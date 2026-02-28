# =========================
# FILE: backend/app/routes.py
# =========================

import os
import uuid
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas
from app.services.openrouter import analyze_image_with_openrouter
from app.utils.image import validate_and_resize_image

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# =========================
# PREDICT ENDPOINT
# =========================

@router.post("/predict", response_model=schemas.PredictResponse)
async def predict_image(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    try:
        content = await file.read()

        ext = os.path.splitext(file.filename)[1] or ".jpg"
        filename = f"{uuid.uuid4().hex}{ext}"
        file_path = os.path.join(UPLOAD_DIR, filename)

        with open(file_path, "wb") as f:
            f.write(content)

        processed_bytes = validate_and_resize_image(content)

        # 🔥 REAL AI CALL
        ai_result = analyze_image_with_openrouter(processed_bytes)

        # Save to DB
        scan = models.Scan(
            image_path=file_path,
            crop_name=ai_result.get("crop_name"),
            disease_name=ai_result.get("disease_name"),
            description=ai_result.get("description"),
            soil_based_suggestions=ai_result.get("soil_based_suggestions"),
            spraying_strategy=ai_result.get("spraying_strategy"),
            recommended_chemicals=ai_result.get("recommended_chemicals"),
            confidence=ai_result.get("confidence"),
        )

        db.add(scan)
        db.commit()
        db.refresh(scan)

        return ai_result

    except Exception as e:
        print("🔥 PREDICTION ERROR:", str(e))
        raise HTTPException(status_code=500, detail=str(e))


# =========================
# HISTORY
# =========================

@router.get("/history", response_model=list[schemas.ScanOut])
def get_history(db: Session = Depends(get_db)):
    scans = (
        db.query(models.Scan)
        .order_by(models.Scan.created_at.desc())
        .limit(50)
        .all()
    )
    return scans


# =========================
# GALLERY
# =========================

@router.get("/gallery", response_model=list[schemas.GalleryOut])
def get_gallery(db: Session = Depends(get_db)):
    items = (
        db.query(models.DatasetGallery)
        .order_by(models.DatasetGallery.id.desc())
        .all()
    )
    return items