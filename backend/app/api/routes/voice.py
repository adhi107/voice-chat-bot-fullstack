from uuid import uuid4

from fastapi import APIRouter

from ...schemas.common import VoiceSessionResponse

router = APIRouter(prefix="/voice")


@router.post("/session", response_model=VoiceSessionResponse)
async def start_voice_session():
    return {
        "session_id": str(uuid4()),
        "assistant_name": "AI Assistant (Sarah)",
        "transcriptions": [
            {"role": "assistant", "text": "Hello! I am Sarah from Customer Success. How can I help you today?"},
            {"role": "user", "text": "Hi, I need help with my subscription plan."},
            {"role": "assistant", "text": "I can certainly help with that. Which plan are you currently on?"},
        ],
    }
