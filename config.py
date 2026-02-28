# =========================
# FILE: backend/app/config.py
# =========================

import os
from dotenv import load_dotenv

load_dotenv()

# OpenRouter API
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "openai/gpt-4o-mini")

# Database URL (fallback to hardcoded if env not set)
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://universalnews_user:V5niNC00UBFDXwyOvFJhCLjiYHFXZi8b@dpg-d4a28v7diees73cr0bm0-a.virginia-postgres.render.com/universalnews"
)

# CORS (frontend URLs)
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")