from datetime import datetime

from ..db.mongo import get_database
from ..schemas.common import ConfigPayload


def _serialize_id(document: dict) -> dict:
    data = dict(document)
    if "_id" in data:
        data["id"] = str(data.pop("_id"))
    return data


async def get_single_document(collection_name: str) -> dict:
    db = get_database()
    document = await db[collection_name].find_one({})
    if not document:
        raise ValueError(f"No document found in {collection_name}")
    return _serialize_id(document)


async def list_documents(collection_name: str, sort_field: str | None = None) -> list[dict]:
    db = get_database()
    cursor = db[collection_name].find({})
    if sort_field:
        cursor = cursor.sort(sort_field, -1)
    documents = await cursor.to_list(length=100)
    return [_serialize_id(document) for document in documents]


async def update_config(payload: ConfigPayload) -> dict:
    db = get_database()
    existing = await db.app_config.find_one({})
    if existing is None:
        raise ValueError("App config is missing")

    await db.app_config.update_one({"_id": existing["_id"]}, {"$set": payload.model_dump()})
    updated = await db.app_config.find_one({"_id": existing["_id"]})
    return _serialize_id(updated)


async def get_or_create_chat_session(session_id: str) -> dict:
    db = get_database()
    session = await db.chat_sessions.find_one({"session_id": session_id})
    if session is None:
        new_session = {
            "session_id": session_id,
            "title": "New Conversation",
            "last_message": "Session created",
            "updated_at": datetime.utcnow().isoformat(),
            "messages": [],
        }
        await db.chat_sessions.insert_one(new_session)
        return _serialize_id(new_session)
    return _serialize_id(session)


async def append_chat_message(session_id: str, message: dict) -> None:
    db = get_database()
    await db.chat_sessions.update_one(
        {"session_id": session_id},
        {
            "$push": {"messages": message},
            "$set": {
                "last_message": message["content"],
                "updated_at": datetime.utcnow().isoformat(),
            },
        },
        upsert=True,
    )
