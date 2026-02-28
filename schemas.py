# =========================
# FILE: backend/app/schemas.py
# =========================

from pydantic import BaseModel
from typing import Optional, Dict, Any, List
from datetime import datetime


# =========================
# BASE SCHEMA
# =========================

class ScanBase(BaseModel):
    crop_name: Optional[str] = None
    disease_name: Optional[str] = None
    description: Optional[str] = None

    # ✅ JSON fields
    soil_based_suggestions: Optional[Dict[str, Any]] = None
    spraying_strategy: Optional[Dict[str, Any]] = None
    recommended_chemicals: Optional[List[Dict[str, Any]]] = None

    confidence: Optional[float] = None


# =========================
# CREATE SCAN
# =========================

class ScanCreate(ScanBase):
    image_path: Optional[str] = None


# =========================
# OUTPUT SCAN
# =========================

class ScanOut(ScanBase):
    id: int
    image_path: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True  # Pydantic v2 compatibility


# =========================
# GALLERY OUTPUT
# =========================

class GalleryOut(BaseModel):
    id: int
    image_url: str
    crop_name: Optional[str] = None
    disease_name: Optional[str] = None

    class Config:
        from_attributes = True


# =========================
# PREDICT RESPONSE
# =========================

class PredictResponse(BaseModel):
    crop_name: Optional[str] = None
    disease_name: Optional[str] = None
    description: Optional[str] = None

    soil_based_suggestions: Optional[Dict[str, Any]] = None
    spraying_strategy: Optional[Dict[str, Any]] = None
    recommended_chemicals: Optional[List[Dict[str, Any]]] = None

    confidence: Optional[float] = None