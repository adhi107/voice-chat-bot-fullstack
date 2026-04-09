from fastapi import APIRouter

from ...schemas.common import BillingResponse
from ...services.repository import get_single_document

router = APIRouter(prefix="/billing")


@router.get("", response_model=BillingResponse)
async def get_billing():
    document = await get_single_document("billing")
    document.pop("id", None)
    return document
