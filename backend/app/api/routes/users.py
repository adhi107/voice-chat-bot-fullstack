from fastapi import APIRouter

from ...schemas.common import UsersResponse
from ...services.repository import list_documents

router = APIRouter(prefix="/users")


@router.get("", response_model=UsersResponse)
async def get_users():
    members = await list_documents("users")
    insights = [
        {"label": "Total Members", "value": str(len(members)), "color": "blue", "icon": "Users"},
        {"label": "Pending Invites", "value": str(len([member for member in members if member["status"] == "pending"])), "color": "orange", "icon": "Mail"},
        {"label": "Active Today", "value": str(len([member for member in members if member["status"] == "active"])), "color": "emerald", "icon": "Activity"},
        {"label": "Role Types", "value": str(len(set(member["role"] for member in members))), "color": "purple", "icon": "Shield"},
    ]
    return {"insights": insights, "members": members}
