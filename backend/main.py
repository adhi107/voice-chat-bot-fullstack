from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .app.api.router import api_router
from .app.core.config import settings
from .app.db.mongo import close_mongo_connection, connect_to_mongo
from .app.db.seed import seed_database


@asynccontextmanager
async def lifespan(_: FastAPI):
    await connect_to_mongo()
    await seed_database()
    yield
    await close_mongo_connection()


app = FastAPI(title=settings.app_name, lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin, "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.api_v1_prefix)


@app.get("/")
async def root():
    return {"message": f"{settings.app_name} is running"}
