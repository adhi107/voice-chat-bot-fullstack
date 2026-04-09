from fastapi import APIRouter

from ...schemas.common import ApiKeysResponse
from ...services.repository import list_documents

router = APIRouter(prefix="/api-keys")


@router.get("", response_model=ApiKeysResponse)
async def get_api_keys():
    keys = await list_documents("api_keys")
    provider_counts = {
        "LLM Providers": len([key for key in keys if key["type"] == "LLM"]),
        "STT Providers": len([key for key in keys if key["type"] == "STT"]),
        "TTS Providers": len([key for key in keys if key["type"] == "TTS"]),
    }
    return {"provider_counts": provider_counts, "keys": keys}
