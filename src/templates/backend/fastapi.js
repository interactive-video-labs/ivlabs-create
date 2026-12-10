export function getFastapiFiles({ projectName }) {
  const fastapiCode = `from typing import Any
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="${projectName} Backend")


class DecisionEvent(BaseModel):
    user_id: str
    session_id: str
    cue_id: str
    value: str | dict[str, Any]


@app.get("/health")
async def health():
    return {"status": "ok", "project": "${projectName}"}


@app.post("/api/decisions")
async def record_decision(event: DecisionEvent):
    return {"accepted": True, "event": event}
`;

  return {
    'main.py': fastapiCode,
  };
}