from fastapi import APIRouter

from ...schemas.common import PaymentsResponse
from ...services.repository import get_single_document

router = APIRouter(prefix="/payments")


@router.get("", response_model=PaymentsResponse)
async def get_payments():
    document = await get_single_document("payments")
    document.pop("id", None)
    return document
