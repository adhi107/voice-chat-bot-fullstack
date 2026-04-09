from fastapi import APIRouter

from .routes import api_keys, billing, chat, config, dashboard, payments, playground, users, voice

api_router = APIRouter()
api_router.include_router(dashboard.router, tags=["dashboard"])
api_router.include_router(config.router, tags=["config"])
api_router.include_router(api_keys.router, tags=["api-keys"])
api_router.include_router(users.router, tags=["users"])
api_router.include_router(billing.router, tags=["billing"])
api_router.include_router(payments.router, tags=["payments"])
api_router.include_router(playground.router, tags=["playground"])
api_router.include_router(chat.router, tags=["chat"])
api_router.include_router(voice.router, tags=["voice"])
