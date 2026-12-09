from typing import Any
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="__PROJECT_NAME__ API")


class DecisionEvent(BaseModel):
    user_id: str
    session_id: str
    cue_id: str
    value: str | dict[str, Any]


@app.get("/health")
async def health():
    return {"status": "ok", "project": "__PROJECT_NAME__"}


@app.post("/api/decisions")
async def record_decision(event: DecisionEvent):
    return {"accepted": True, "event": event}