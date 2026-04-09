import asyncio
from datetime import datetime
from uuid import uuid4

from .repository import append_chat_message


def build_assistant_reply(prompt: str, persona: str) -> str:
    lower_prompt = prompt.lower()
    if "billing" in lower_prompt:
        return "I can help with billing. I can review plan details, payment status, and next invoice timing based on your workspace configuration."
    if "subscription" in lower_prompt or "plan" in lower_prompt:
        return "Your current setup looks aligned for a production-grade voice and chat workflow. If you want, I can walk through plan recommendations and deployment-readiness next."
    if "hello" in lower_prompt or "hi" in lower_prompt:
        return "Hello. I am ready to help with your AI Core workspace, including chatbot, voicebot, billing, and configuration tasks."

    return f"{persona.split('.')[0]}. Based on your message, I recommend updating the workspace configuration first, then testing the pipeline in Playground before deployment."


async def stream_reply_chunks(reply: str):
    for index, word in enumerate(reply.split(" ")):
        suffix = "" if index == len(reply.split(" ")) - 1 else " "
        yield word + suffix
        await asyncio.sleep(0.03)


def make_message(role: str, content: str) -> dict:
    return {
        "id": str(uuid4()),
        "role": role,
        "content": content,
        "timestamp": datetime.now().strftime("%I:%M %p"),
    }


async def store_chat_exchange(session_id: str, prompt: str, reply: str) -> None:
    await append_chat_message(session_id, make_message("user", prompt))
    await append_chat_message(session_id, make_message("assistant", reply))
