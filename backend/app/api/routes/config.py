from fastapi import APIRouter

from ...schemas.common import ConfigPayload, ConfigResponse
from ...services.repository import get_single_document, update_config

router = APIRouter(prefix="/config")


@router.get("", response_model=ConfigResponse)
async def get_config():
    document = await get_single_document("app_config")
    document.pop("id", None)
    return document


@router.put("", response_model=ConfigResponse)
async def save_config(payload: ConfigPayload):
    updated = await update_config(payload)
    updated.pop("id", None)
    return updated
