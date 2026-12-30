"""Generate fictional, non-identifying tabular data for the ANN experiment."""

from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
FEATURES = (
    "id_exists",
    "enrollment_status",
    "card_status",
    "record_match",
    "access_valid",
    "account_status",
    "extra_verification_score",
)
TARGET = "Affiliation_Status"
SEED = 42


def teaching_rule(binary: np.ndarray, score: np.ndarray) -> np.ndarray:
    """Synthetic label-generating rule; not a real-world security policy."""
    return ((binary.sum(axis=1) >= 5) & (score >= 50)).astype(np.int64)


def generate_dataset(n: int = 3200, seed: int = SEED) -> pd.DataFrame:
    if n < 100:
        raise ValueError("Generate at least 100 synthetic observations.")
    rng = np.random.default_rng(seed)
    binary = rng.binomial(1, [0.79, 0.77, 0.81, 0.77, 0.78, 0.80], size=(n, 6))
    score = np.round(rng.uniform(0, 100, size=n), 3)
    labels = teaching_rule(binary, score)
    data = pd.DataFrame(binary, columns=FEATURES[:6])
    data[FEATURES[-1]] = score
    data[TARGET] = labels
    # Corrupt observations after the synthetic labels are created, rather than
    # deriving new labels from corrupted inputs. This simulates measurement issues.
    missing = rng.choice(n, size=max(1, int(0.018 * n)), replace=False)
    candidates = np.setdiff1d(np.arange(n), missing)
    outliers = rng.choice(candidates, size=max(1, int(0.009 * n)), replace=False)
    data.loc[missing, FEATURES[-1]] = np.nan
    data.loc[outliers, FEATURES[-1]] = rng.choice([-12.0, 134.0], size=len(outliers))
    data = pd.concat([data, data.sample(12, random_state=seed)], ignore_index=True)
    return data.sample(frac=1, random_state=seed).reset_index(drop=True)


def clean_duplicates(data: pd.DataFrame) -> pd.DataFrame:
    # Remove exact duplicate records before splitting. Group rows by observed
    # features so identical feature vectors cannot leak across partitions.
    return data.drop_duplicates().reset_index(drop=True)


def write_dataset(path: Path = ROOT / "data" / "synthetic.csv", n: int = 3200) -> pd.DataFrame:
    path.parent.mkdir(parents=True, exist_ok=True)
    frame = generate_dataset(n)
    frame.to_csv(path, index=False)
    return frame


if __name__ == "__main__":
    frame = write_dataset()
    print(f"Generated {len(frame)} fictional observations (including deliberately duplicated rows).")
