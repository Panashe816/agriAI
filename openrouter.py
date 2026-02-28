import os
import base64
import requests
import json
import re
from dotenv import load_dotenv
from pathlib import Path

# =========================
# LOAD ENV FILE PROPERLY
# =========================

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = BASE_DIR / ".env"

load_dotenv(dotenv_path=ENV_PATH)

print("🔥 OPENROUTER FILE LOADED")
print("📂 ENV PATH:", ENV_PATH)
print("📂 ENV EXISTS:", ENV_PATH.exists())

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "qwen/qwen-2.5-vl")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

print("🔑 API KEY FOUND:", bool(OPENROUTER_API_KEY))
print("🧠 DEFAULT MODEL:", OPENROUTER_MODEL)


# =========================
# MAIN FUNCTION
# =========================

def analyze_image_with_openrouter(image_bytes: bytes) -> dict:
    """
    Sends image to OpenRouter Vision model.
    Returns structured agricultural diagnosis.
    """

    print("🚀 OpenRouter function EXECUTED")

    if not OPENROUTER_API_KEY:
        raise RuntimeError("❌ OPENROUTER_API_KEY is not set in environment variables")

    model = OPENROUTER_MODEL or "qwen/qwen-2.5-vl"
    print("🧠 Using model:", model)

    try:
        image_b64 = base64.b64encode(image_bytes).decode("utf-8")

        # =========================
        # PROFESSIONAL AGRI PROMPT
        # =========================
        prompt = (
            "You are a professional Zimbabwe agricultural plant pathologist.\n"
            "Analyze the crop image carefully.\n\n"
            "Return ONLY valid JSON with these keys:\n"
            "crop_name,\n"
            "disease_name,\n"
            "description,\n"
            "soil_based_suggestions,\n"
            "spraying_strategy,\n"
            "recommended_chemicals,\n"
            "confidence (0-100).\n\n"
            "For recommended_chemicals include:\n"
            "- Chemical type (fungicide/herbicide/insecticide)\n"
            "- Active ingredient\n"
            "- Example product commonly available in Zimbabwe\n"
            "- Basic dosage per litre of water\n\n"
            "Use chemicals commonly available in Zimbabwe such as:\n"
            "Mancozeb, Copper Oxychloride, Metalaxyl, Azoxystrobin, "
            "Chlorpyrifos, Lambda-cyhalothrin.\n\n"
            "For soil_based_suggestions include:\n"
            "- pH correction if relevant\n"
            "- Organic matter improvement\n"
            "- Crop rotation advice\n\n"
            "For spraying_strategy include:\n"
            "- Best time of day to spray\n"
            "- Re-application interval\n"
            "- Preventative vs curative guidance\n\n"
            "Confidence must be strictly between 0 and 100."
        )

        payload = {
            "model": model,
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{image_b64}"
                            },
                        },
                    ],
                }
            ],
            "max_tokens": 600,
            "temperature": 0.2,
        }

        headers = {
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost",
            "X-Title": "Agri AI Project",
        }

        print("📡 Sending request to OpenRouter...")

        response = requests.post(
            OPENROUTER_URL,
            json=payload,
            headers=headers,
            timeout=60,
        )

        print("📡 Status Code:", response.status_code)

        if response.status_code != 200:
            raise RuntimeError(
                f"❌ OpenRouter API Error {response.status_code}: {response.text}"
            )

        data = response.json()

        if "choices" not in data:
            raise RuntimeError(f"❌ Unexpected OpenRouter response format: {data}")

        content = data["choices"][0]["message"]["content"]
        print("🧠 AI Raw Content:", content)

        # Extract JSON safely
        json_match = re.search(r"\{.*\}", content, re.DOTALL)

        if not json_match:
            raise ValueError(
                f"❌ Model did not return valid JSON. Full content: {content}"
            )

        parsed = json.loads(json_match.group())

        # =========================
        # SAFE CONFIDENCE FIX
        # =========================
        if parsed.get("confidence") is not None:
            conf = parsed["confidence"]

            if isinstance(conf, (int, float)):
                if 0 <= conf <= 1:
                    parsed["confidence"] = round(conf * 100, 2)
                elif 1 < conf <= 100:
                    parsed["confidence"] = round(conf, 2)
                else:
                    parsed["confidence"] = min(round(conf, 2), 100)

        print("✅ Final Parsed JSON:", parsed)

        return parsed

    except requests.exceptions.RequestException as e:
        raise RuntimeError(f"❌ Network error while calling OpenRouter: {str(e)}")

    except json.JSONDecodeError as e:
        raise RuntimeError(f"❌ JSON parsing error: {str(e)}")

    except Exception as e:
        raise RuntimeError(f"❌ Unexpected error in OpenRouter service: {str(e)}")