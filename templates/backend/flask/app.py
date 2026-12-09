from typing import Any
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
    return jsonify({"status": "ok", "project": "__PROJECT_NAME__"})


@app.post("/api/decisions")
def record_decision():
    payload = request.get_json(silent=True) or {}
    try:
        event = DecisionEvent(**payload)
    except ValidationError as exc:
        return jsonify({"accepted": False, "errors": exc.errors()}), 400

    return jsonify({"accepted": True, "event": event.model_dump()}), 201


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)