"""Fit the 7–16–8–1 Keras ANN, evaluate held-out data and export the artifacts."""

import os
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")
os.environ.setdefault("TF_NUM_INTRAOP_THREADS", "1")
os.environ.setdefault("TF_NUM_INTEROP_THREADS", "1")
os.environ.setdefault("OMP_NUM_THREADS", "1")
os.environ.setdefault("TF_ENABLE_ONEDNN_OPTS", "0")

import argparse
import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.metrics import (
    accuracy_score, balanced_accuracy_score, confusion_matrix, f1_score,
    log_loss, precision_score, recall_score, roc_auc_score,
)
from sklearn.model_selection import StratifiedGroupKFold
from sklearn.preprocessing import StandardScaler

from campus.dataset import FEATURES, TARGET, ROOT, SEED, clean_duplicates, teaching_rule, write_dataset


def split_data(raw: pd.DataFrame, seed: int = SEED):
    frame = clean_duplicates(raw)
    # Equal observed feature combinations remain in one partition, even if
    # corrupted observations share different latent labels.
    groups = pd.util.hash_pandas_object(frame[list(FEATURES)], index=False)
    y = frame[TARGET].to_numpy()
    outer = StratifiedGroupKFold(n_splits=5, shuffle=True, random_state=seed)
    train_val, test = next(outer.split(frame, y, groups=groups))
    inner = StratifiedGroupKFold(n_splits=4, shuffle=True, random_state=seed)
    train_part, val_part = next(inner.split(frame.iloc[train_val], y[train_val], groups=groups.iloc[train_val]))
    return frame, train_val[train_part], train_val[val_part], test


def preprocess(frame, train, val, test):
    # Range clipping is deterministic. Imputation and scaling are fit only
    # on training data; validation and test never influence their parameters.
    x = frame[list(FEATURES)].to_numpy(dtype=np.float64)
    x[:, -1] = np.clip(x[:, -1], 0.0, 100.0)
    imputer = SimpleImputer(strategy="median")
    x_train = imputer.fit_transform(x[train])
    scaler = StandardScaler().fit(x_train)
    raw_parts = [x_train, imputer.transform(x[val]), imputer.transform(x[test])]
    parts = [scaler.transform(part).astype(np.float32) for part in raw_parts]
    return parts, raw_parts, imputer, scaler


def metrics(y, predicted, probabilities=None):
    result = {
        "accuracy": float(accuracy_score(y, predicted)),
        "balanced_accuracy": float(balanced_accuracy_score(y, predicted)),
        "precision": float(precision_score(y, predicted, zero_division=0)),
        "recall": float(recall_score(y, predicted, zero_division=0)),
        "f1": float(f1_score(y, predicted, zero_division=0)),
        "confusion_matrix": confusion_matrix(y, predicted, labels=[0, 1]).tolist(),
    }
    if probabilities is not None:
        result["roc_auc"] = float(roc_auc_score(y, probabilities))
        result["log_loss"] = float(log_loss(y, probabilities, labels=[0, 1]))
    return result


def train_model(epochs=80, n=3200):
    import tensorflow as tf
    from tensorflow import keras

    tf.keras.utils.set_random_seed(SEED)
    tf.config.threading.set_intra_op_parallelism_threads(1)
    tf.config.threading.set_inter_op_parallelism_threads(1)
    raw = write_dataset(n=n)
    frame, train, val, test = split_data(raw)
    (xt, xv, xs), (_, _, original_test), imputer, scaler = preprocess(frame, train, val, test)
    y = frame[TARGET].to_numpy(dtype=np.int64)
    yt, yv, ys = y[train], y[val], y[test]
    model = keras.Sequential([
        keras.Input(shape=(7,)),
        keras.layers.Dense(16, activation="relu"),
        keras.layers.Dense(8, activation="relu"),
        keras.layers.Dense(1, activation="sigmoid"),
    ], name="campus_affiliation_ann")
    model.compile(optimizer=keras.optimizers.Adam(learning_rate=0.002),
                  loss="binary_crossentropy", metrics=["accuracy"])
    options = tf.data.Options()
    options.threading.private_threadpool_size = 1
    options.threading.max_intra_op_parallelism = 1
    train_ds = tf.data.Dataset.from_tensor_slices((xt, yt)).shuffle(len(train), seed=SEED).batch(32).with_options(options)
    val_ds = tf.data.Dataset.from_tensor_slices((xv, yv)).batch(32).with_options(options)
    hist = model.fit(train_ds, validation_data=val_ds,
                     epochs=epochs, verbose=0,
                     callbacks=[keras.callbacks.EarlyStopping(monitor="val_loss", patience=9, restore_best_weights=True)])
    probs = model(xs, training=False).numpy().reshape(-1)
    pred = (probs >= 0.5).astype(np.int64)
    rule = teaching_rule(original_test[:, :6], original_test[:, -1])
    majority_class = int(np.mean(yt) >= 0.5)
    majority = np.full_like(ys, majority_class)
    report = {
        "seed": SEED, "data_source": "synthetic only",
        "rows_raw": len(raw), "rows_clean": len(frame),
        "duplicate_rows_removed": len(raw) - len(frame),
        "missing_scores_raw": int(raw[FEATURES[-1]].isna().sum()),
        "out_of_range_scores_raw": int(((raw[FEATURES[-1]] < 0) | (raw[FEATURES[-1]] > 100)).sum()),
        "class_counts": {str(k): int(v) for k, v in frame[TARGET].value_counts().items()},
        "splits": {"train": len(train), "validation": len(val), "test": len(test)},
        "parameters": int(model.count_params()), "epochs_run": len(hist.history["loss"]),
        "best_epoch": int(np.argmin(hist.history["val_loss"]) + 1),
        "test": metrics(ys, pred, probs),
        "rule_baseline": metrics(ys, rule),
        "majority_baseline": metrics(ys, majority),
        "history": {key: [float(v) for v in values] for key, values in hist.history.items()},
        "threshold": 0.5,
        "note": "Labels originate from a teaching rule; evaluation is synthetic and is not evidence of safe real-world access control. Score is uncalibrated.",
    }
    layers = []
    for layer in model.layers:
        kernel, bias = layer.get_weights()
        layers.append({"activation": layer.activation.__name__, "kernel": kernel.tolist(), "bias": bias.tolist()})
    exported = {"version": 1, "features": list(FEATURES), "mean": scaler.mean_.tolist(),
                "scale": scaler.scale_.tolist(), "imputation": imputer.statistics_.tolist(),
                "threshold": 0.5, "layers": layers}
    out = ROOT / "artifacts"
    out.mkdir(exist_ok=True)
    model.save(out / "campus_ann.keras")
    (out / "model.json").write_text(json.dumps(exported, indent=2) + "\n")
    (out / "metrics.json").write_text(json.dumps(report, indent=2) + "\n")
    # A compact reproducibility bundle for browser-side inference.
    from campus.inference import predict
    cases = []
    raw_test = original_test
    for idx in np.linspace(0, len(raw_test) - 1, 24, dtype=int):
        features = dict(zip(FEATURES, raw_test[idx].tolist()))
        prediction = predict(features, exported)
        assert abs(prediction["model_score"] - float(probs[idx])) < 1e-5
        cases.append({"features": features, "score": float(probs[idx]), "class": int(pred[idx])})
    (out / "parity_cases.json").write_text(json.dumps(cases, indent=2) + "\n")
    (ROOT / "demo" / "model-data.js").write_text(
        "// Exported directly from trained Keras model and held-out test report.\n"
        + "const CAMPUS_MODEL = " + json.dumps(exported, separators=(",", ":")) + ";\n"
        + "const CAMPUS_METRICS = " + json.dumps(report, separators=(",", ":")) + ";\n"
    )
    print(json.dumps({k: report[k] for k in ["rows_raw", "rows_clean", "splits", "parameters", "epochs_run", "best_epoch", "test", "rule_baseline", "majority_baseline"]}, indent=2))
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--epochs", type=int, default=80)
    parser.add_argument("--rows", type=int, default=3200)
    args = parser.parse_args()
    train_model(args.epochs, args.rows)
