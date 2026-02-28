# =========================
# FILE: backend/app/utils/image.py
# =========================

from PIL import Image
import io


def validate_and_resize_image(image_bytes: bytes, max_size: int = 1024) -> bytes:
    """
    Validates that bytes are an image and resizes it to max_size (keeping aspect ratio).
    Returns resized image bytes (JPEG).
    """
    try:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except Exception:
        raise ValueError("Invalid image file")

    # Resize while maintaining aspect ratio
    w, h = img.size
    if max(w, h) > max_size:
        scale = max_size / float(max(w, h))
        new_w = int(w * scale)
        new_h = int(h * scale)
        img = img.resize((new_w, new_h), Image.LANCZOS)

    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=85)
    return buf.getvalue()