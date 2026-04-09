from fastapi import APIRouter

from ...schemas.common import PlaygroundResponse, PlaygroundTestRequest, PlaygroundTestResponse
from ...services.repository import get_single_document

router = APIRouter(prefix="/playground")


@router.get("", response_model=PlaygroundResponse)
async def get_playground():
    document = await get_single_document("playground")
    document.pop("id", None)
    return document


@router.post("/test", response_model=PlaygroundTestResponse)
async def test_playground(payload: PlaygroundTestRequest):
    response = (
        f"This is a simulated AI response using {payload.llm_provider}. "
        f"The request flowed through {payload.stt_provider} and {payload.tts_provider} successfully."
    )
    return {
        "response": response,
        "latency": "450ms",
        "tokens_used": max(64, len(payload.input_text.split()) * 16),
        "total_cost": "$0.012",
        "efficiency": "98%",
    }
