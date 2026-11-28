"""
Portable FastAPI reference backend for Render / Railway / Cloud Run deployment.
Note: The live AI Studio preview runs natively on server.ts (Node/Express).
"""

import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from chatbot import generate_cm_bot_reply

app = FastAPI(title="CM Portfolio API", version="1.0.0")

allowed_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)


class ChatMessage(BaseModel):
    role: str = Field(..., pattern="^(user|assistant)$")
    content: str = Field(..., min_length=1, max_length=1000)


class ChatRequest(BaseModel):
    messages: list[ChatMessage] = Field(..., min_length=1, max_length=16)


@app.get("/api/health")
def health_check():
    return {"ok": True, "aiConfigured": bool(os.getenv("GEMINI_API_KEY"))}


@app.post("/api/chat")
async def chat_endpoint(payload: ChatRequest):
    if payload.messages[-1].role != "user":
        raise HTTPException(status_code=400, detail="Latest message must be from the user.")
    try:
        reply = generate_cm_bot_reply([m.model_dump() for m in payload.messages])
        return {"reply": reply}
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=502, detail="Unable to reach Gemini API right now.") from exc
