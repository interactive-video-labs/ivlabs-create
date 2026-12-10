export function getBackendFiles({ projectName, backend = 'none' }) {
  if (backend === 'fastapi') {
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

  if (backend === 'flask') {
    const flaskCode = `from typing import Any
from flask import Flask, jsonify, request
from pydantic import BaseModel, ValidationError

app = Flask(__name__)


class DecisionEvent(BaseModel):
    user_id: str
    session_id: str
    cue_id: str
    value: str | dict[str, Any]


@app.get("/health")
def health():
    return jsonify({"status": "ok", "project": "${projectName}"})


@app.post("/api/decisions")
def record_decision():
    try:
        event = DecisionEvent.model_validate(request.get_json(silent=True) or {})
    except ValidationError as exc:
        return jsonify({"accepted": False, "errors": exc.errors()}), 422

    return jsonify({"accepted": True, "event": event.model_dump()})
`;

    return {
      'app.py': flaskCode,
    };
  }

  return {};
}