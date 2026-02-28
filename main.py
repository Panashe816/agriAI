# =========================
# FILE: backend/app/main.py
# =========================

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware

from app.config import ALLOWED_ORIGINS
from app.database import engine, Base
from app import models  # ensures models are registered
from app.routes import router


# =========================
# CREATE APP (ONLY ONCE)
# =========================

app = FastAPI(
    title="Agri AI Backend",
    description="AI-powered pest and disease detection API (OpenRouter Vision)",
    version="1.0.0",
)

# =========================
# DATABASE INIT
# =========================

Base.metadata.create_all(bind=engine)


# =========================
# MIDDLEWARE
# =========================

# 🔥 CORS (DEV SAFE VERSION)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all for local development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# GZip Compression
app.add_middleware(
    GZipMiddleware,
    minimum_size=1000,
)


# =========================
# ROUTES
# =========================

app.include_router(router)


# =========================
# HEALTH CHECK
# =========================

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "agri-ai-backend"}


# =========================
# ROOT
# =========================

@app.get("/")
def root():
    return {
        "message": "Agri AI Backend is running 🚀",
        "docs": "/docs",
        "health": "/health",
    }