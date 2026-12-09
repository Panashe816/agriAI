# =========================
# FILE: backend/app/config.py
# =========================

import os
from dotenv import load_dotenv

load_dotenv()

# OpenRouter API
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "openai/gpt-4o-mini")

# Database URL must be supplied through the hosting environment or local .env file.
DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is not set. Add it to the environment variables.")

# CORS (frontend URLs)
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")