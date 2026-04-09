from fastapi import APIRouter

from ...schemas.common import DashboardResponse
from ...services.repository import get_single_document

router = APIRouter(prefix="/dashboard")


@router.get("", response_model=DashboardResponse)
async def get_dashboard():
    document = await get_single_document("dashboard")
    document.pop("id", None)
    return document
