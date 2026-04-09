import json

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from ...services.chat import build_assistant_reply, store_chat_exchange, stream_reply_chunks
from ...services.repository import get_or_create_chat_session, get_single_document, list_documents

router = APIRouter(prefix="/chat")


@router.get("", response_model=dict)
async def bootstrap_chat():
    sessions = await list_documents("chat_sessions", "updated_at")
    default_session = sessions[0] if sessions else await get_or_create_chat_session("seed-session")
    return {
        "conversations": [
            {
                "id": session["session_id"],
                "title": session.get("title", "Conversation"),
                "last_message": session.get("last_message", ""),
                "time": "Live",
            }
            for session in sessions[:8]
        ],
        "messages": default_session.get("messages", []),
    }


@router.websocket("/stream/{session_id}")
async def stream_chat(session_id: str, websocket: WebSocket):
    await websocket.accept()
    await get_or_create_chat_session(session_id)
    config = await get_single_document("app_config")
    persona = config["primary_system_persona"]

    try:
        while True:
            payload = await websocket.receive_text()
            content = json.loads(payload).get("content", "").strip()
            if not content:
                continue

            reply = build_assistant_reply(content, persona)
            async for chunk in stream_reply_chunks(reply):
                await websocket.send_json({"type": "chunk", "content": chunk})

            await store_chat_exchange(session_id, content, reply)
            await websocket.send_json({"type": "done"})
    except WebSocketDisconnect:
        return
