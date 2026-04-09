from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    app_name: str = "AI Core Backend"
    app_env: str = "development"
    api_v1_prefix: str = "/api/v1"
    mongodb_url: str = "mongodb://127.0.0.1:27017"
    mongodb_db: str = "voicechatbot"
    frontend_origin: str = "http://localhost:3000"

    model_config = SettingsConfigDict(env_file=BASE_DIR / ".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
