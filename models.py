# =========================
# FILE: backend/app/models.py
# =========================

from sqlalchemy import Column, Integer, String, Text, Float, DateTime
from sqlalchemy.sql import func
from sqlalchemy.dialects.postgresql import JSONB
from app.database import Base


class Scan(Base):
    __tablename__ = "scans"

    id = Column(Integer, primary_key=True, index=True)

    image_path = Column(Text, nullable=True)

    crop_name = Column(String(100), nullable=True)
    disease_name = Column(String(200), nullable=True)
    description = Column(Text, nullable=True)

    # ✅ JSON fields for Postgres
    soil_based_suggestions = Column(JSONB, nullable=True)
    spraying_strategy = Column(JSONB, nullable=True)
    recommended_chemicals = Column(JSONB, nullable=True)

    confidence = Column(Float, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )


class DatasetGallery(Base):
    __tablename__ = "dataset_gallery"

    id = Column(Integer, primary_key=True, index=True)
    image_url = Column(Text, nullable=False)

    crop_name = Column(String(100), nullable=True)
    disease_name = Column(String(200), nullable=True)