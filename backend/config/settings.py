import os
from typing import Literal
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    """
    Application Settings loader using Pydantic Settings.
    Loads configurations from environment variables or .env file.
    """
    ENV: Literal["development", "qa", "production"] = "development"
    OPENAI_API_KEY: str
    LOG_LEVEL: str = "INFO"

    # SettingsConfigDict specifies env file source and loading behavior
    model_config = SettingsConfigDict(
        env_file=os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env"),
        env_file_encoding="utf-8",
        extra="ignore"
    )

# Instantiate settings
settings = Settings()
