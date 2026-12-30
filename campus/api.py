"""Minimal synthetic-only REST inference API; no authentication or real records."""
from typing import Literal
from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict, Field, field_validator

from campus.inference import predict

app = FastAPI(title="Campus Affiliation AI", version="1.0.0",
              description="Educational synthetic ANN demonstration. Not a door-access or identity verification service.")


class SyntheticInput(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    id_exists: Literal[0, 1]
    enrollment_status: Literal[0, 1]
    card_status: Literal[0, 1]
    record_match: Literal[0, 1]
    access_valid: Literal[0, 1]
    account_status: Literal[0, 1]
    extra_verification_score: float = Field(ge=0, le=100, allow_inf_nan=False)

    @field_validator("*", mode="before")
    @classmethod
    def reject_non_numbers(cls, value):
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise ValueError("A number is required; booleans are not accepted.")
        return value


@app.get("/health")
def health():
    return {"status": "ok", "mode": "synthetic-demo"}


@app.post("/predict")
def predict_synthetic(payload: SyntheticInput):
    return predict(payload.model_dump())
