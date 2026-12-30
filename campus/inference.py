"""Evaluate the exported, trained ANN without TensorFlow or external services."""

import json
import math
from functools import lru_cache
from pathlib import Path
from typing import Mapping

MODEL_PATH = Path(__file__).resolve().parents[1] / "artifacts" / "model.json"


@lru_cache(maxsize=1)
def load_model(path: Path = MODEL_PATH) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def _validate_input(features: Mapping[str, float], keys: list[str]) -> list[float]:
    if set(features) != set(keys):
        raise ValueError("Exactly the seven documented features are required.")
    values = []
    for key in keys:
        value = features[key]
        if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
            raise ValueError(f"{key} must be a finite number.")
        if key == "extra_verification_score":
            if not 0 <= value <= 100:
                raise ValueError("Verification score must be between 0 and 100.")
        elif value not in (0, 1):
            raise ValueError(f"{key} must be 0 or 1.")
        values.append(float(value))
    return values


def predict(features: Mapping[str, float], model: dict | None = None) -> dict:
    model = model if model is not None else load_model()
    row = _validate_input(features, model["features"])
    activations = [(v - m) / s for v, m, s in zip(row, model["mean"], model["scale"])]
    for layer in model["layers"]:
        values = [
            bias + sum(x * weights[j] for x, weights in zip(activations, layer["kernel"]))
            for j, bias in enumerate(layer["bias"])
        ]
        if layer["activation"] == "relu":
            activations = [max(0.0, v) for v in values]
        elif layer["activation"] == "sigmoid":
            activations = [1.0 / (1.0 + math.exp(-max(-60.0, min(60.0, v)))) for v in values]
        else:
            raise ValueError("Unsupported model layer.")
    score = activations[0]
    predicted = int(score >= model["threshold"])
    baseline = int(sum(row[:6]) >= 5 and row[-1] >= 50)
    return {
        "predicted_class": predicted,
        "classification": "Affiliated" if predicted else "Non-Affiliated",
        "model_score": round(score, 8),
        "rule_baseline_class": baseline,
        "disclaimer": "Synthetic educational classification only; not an access authorization decision.",
    }
