 from contextlib import asynccontextmanager
import os
import re
from typing import Any, List, Optional
from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import types
from pydantic import BaseModel, Field

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip()

gemini_client: Optional[genai.Client] = (
    genai.Client(api_key=GEMINI_API_KEY) if GEMINI_API_KEY else None
)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    yield
    if gemini_client is not None:
        await gemini_client.aio.aclose()


app = FastAPI(
    title="BuildSphere 3D — Unlimited 3D Exterior DNA Backend",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

# ==========================================================================
# PARAMETRIC 3D DNA VOCABULARY
# ==========================================================================
VALID_FACADES = [
    "diagrid", "cantilever", "staggered", "curtain-glass", "wave-louvers",
    "vertical-fins", "jaali-screen", "colonnade", "ribbon-bands", "brise-soleil",
]

VALID_ROOFS = [
    "butterfly", "sloped-shed", "curved-barrel", "double-gable",
    "floating-canopy", "infinity-pool", "solar-wing", "pergola",
]

VALID_BALCONIES = ["frameless-glass", "horizontal-rails", "planter-trough", "curved-slab"]

FACADE_TO_LEGACY = {
    "diagrid": "smart-solar-aero",
    "cantilever": "cantilever-horizon",
    "staggered": "cantilever-horizon",
    "curtain-glass": "skyline-glass",
    "wave-louvers": "parametric-wave",
    "vertical-fins": "tropical-teak-fin",
    "jaali-screen": "modern-jaali",
    "colonnade": "mediterranean-colonnade",
    "ribbon-bands": "pearl-champagne-frame",
    "brise-soleil": "nordic-timber-glass",
}

ROOF_TO_LEGACY = {
    "butterfly": "butterfly-roof",
    "sloped-shed": "butterfly-roof",
    "curved-barrel": "pergola-lounge",
    "double-gable": "pergola-lounge",
    "floating-canopy": "pergola-lounge",
    "infinity-pool": "infinity-deck",
    "solar-wing": "solar-canopy",
    "pergola": "pergola-lounge",
}


# ==========================================================================
# REQUEST & FLAT PYDANTIC STRUCTURED OUTPUT SCHEMAS
# ==========================================================================
class LockedStructure(BaseModel):
    floors: int = 2
    bhk: int = 3


class AIArchitectRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=1000)
    currentConfig: Optional[dict[str, Any]] = None
    lockedStructure: Optional[LockedStructure] = None
    exteriorOnly: bool = True
    brightDaylightOnly: bool = True
    availableArchetypes: list[str] = Field(default_factory=list)


class GeminiExteriorOption(BaseModel):
    name: str = Field(description="Original creative concept name (3-5 words).")
    tag: str = Field(description="Short 2-3 word badge (e.g. 'Diagrid Butterfly').")
    summary: str = Field(description="One concise sentence describing facade, custom colors, and roof.")
    facadeMode: str = Field(description="One of: diagrid, cantilever, staggered, curtain-glass, wave-louvers, vertical-fins, jaali-screen, colonnade, ribbon-bands, brise-soleil.")
    roofType: str = Field(description="One of: butterfly, sloped-shed, curved-barrel, double-gable, floating-canopy, infinity-pool, solar-wing, pergola.")
    balconyStyle: str = Field(description="One of: frameless-glass, horizontal-rails, planter-trough, curved-slab.")
    wallHex: str = Field(description="Bright daylight wall hex color (e.g. #F8FAFC, #FAF3E8, #EAE2D3).")
    accentHex: str = Field(description="Accent cladding/fin/roof hex color (e.g. #C47E3E, #2A9D8F, #D4AF6A).")
    trimHex: str = Field(description="Frame/mullion hex color (e.g. #CBD5E1, #B08968, #64748B).")
    glassTintHex: str = Field(description="Window glass tint hex color (e.g. #93C5FD, #7DD3FC, #A7F3D0).")
    overhangDepth: float = Field(description="Overhang projection in meters (0.6 to 2.6).")
    finDensity: int = Field(description="Fins/louvers/diagrid bays per floor (4 to 14).")
    roofPitchDeg: int = Field(description="Roof tilt or arch angle in degrees (8 to 28).")
    staggerShift: float = Field(description="Alternating floor horizontal offset in meters (0.0 to 1.8).")
    planters: bool = Field(description="Add 3D balcony planters.")
    sunBreakers: bool = Field(description="Add angled architectural sun-breaker blades.")
    entryCanopy: bool = Field(description="Add sculptural glass and metal entrance canopy.")
    accentGlow: bool = Field(description="Add subtle warm or sky architectural cove lighting.")


class GeminiArchitectResponse(BaseModel):
    replyText: str = Field(description="Friendly 1-2 sentence summary introducing the 4 custom DNA designs.")
    options: list[GeminiExteriorOption] = Field(description="Exactly 4 completely distinct exterior concepts.")


# ==========================================================================
# SANITIZATION HELPERS
# ==========================================================================
HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


def clean_hex(val: Optional[str], fallback: str) -> str:
    return val.strip().upper() if isinstance(val, str) and HEX_RE.match(val.strip()) else fallback


def brighten_wall_hex(hex_color: str, bright_only: bool) -> str:
    if not bright_only:
        return hex_color
    r, g, b = int(hex_color[1:3], 16), int(hex_color[3:5], 16), int(hex_color[5:7], 16)
    if (0.299 * r + 0.587 * g + 0.114 * b) / 255.0 >= 0.72:
        return hex_color
    nr = min(255, int(r + (248 - r) * 0.68))
    ng = min(255, int(g + (250 - g) * 0.68))
    nb = min(255, int(b + (252 - b) * 0.68))
    return f"#{nr:02X}{ng:02X}{nb:02X}"


def clamp_num(val: Any, lo: float, hi: float, default: float, as_int: bool = False):
    try:
        num = max(lo, min(hi, float(val)))
        return int(round(num)) if as_int else round(num, 2)
    except (TypeError, ValueError):
        return int(default) if as_int else default


def pick_unique(val: Optional[str], allowed: list[str], used: set[str], idx: int) -> str:
    clean = (val or "").strip().lower()
    chosen = clean if (clean in allowed and clean not in used) else None
    if not chosen:
        leftover = [x for x in allowed if x not in used]
        chosen = leftover[0] if leftover else allowed[idx % len(allowed)]
    used.add(chosen)
    return chosen


def format_options(raw_options: list[GeminiExteriorOption], floors: int, bhk: int, bright_only: bool) -> list[dict[str, Any]]:
    used_facades: set[str] = set()
    used_roofs: set[str] = set()
    results: list[dict[str, Any]] = []

    for idx, opt in enumerate(raw_options[:4]):
        facade = pick_unique(opt.facadeMode, VALID_FACADES, used_facades, idx)
        roof = pick_unique(opt.roofType, VALID_ROOFS, used_roofs, idx)
        balcony = (opt.balconyStyle or "").strip().lower()
        if balcony not in VALID_BALCONIES:
            balcony = VALID_BALCONIES[idx % len(VALID_BALCONIES)]

        wall_hex = brighten_wall_hex(clean_hex(opt.wallHex, "#F8FAFC"), bright_only)
        accent_hex = clean_hex(opt.accentHex, "#C47E3E")
        trim_hex = clean_hex(opt.trimHex, "#CBD5E1")
        glass_hex = clean_hex(opt.glassTintHex, "#93C5FD")

        dna = {
            "facadeMode": facade,
            "roofType": roof,
            "balconyStyle": balcony,
            "wallHex": wall_hex,
            "accentHex": accent_hex,
            "trimHex": trim_hex,
            "glassTintHex": glass_hex,
            "overhangDepth": clamp_num(opt.overhangDepth, 0.6, 2.6, 1.4),
            "finDensity": clamp_num(opt.finDensity, 4, 14, 8, as_int=True),
            "roofPitchDeg": clamp_num(opt.roofPitchDeg, 8, 28, 16, as_int=True),
            "staggerShift": clamp_num(opt.staggerShift, 0.0, 1.8, 0.7),
            "planters": bool(opt.planters),
            "sunBreakers": bool(opt.sunBreakers),
            "entryCanopy": bool(opt.entryCanopy),
            "accentGlow": bool(opt.accentGlow),
        }

        slug = re.sub(r"[^a-z0-9]+", "-", f"{facade}-{roof}-{opt.name}".lower()).strip("-")[:36]
        legacy_terrace = ROOF_TO_LEGACY.get(roof, "pergola-lounge")

        results.append({
            "id": f"dna-{slug}-{idx + 1}",
            "fallbackArchetypeId": FACADE_TO_LEGACY.get(facade, "skyline-glass"),
            "name": opt.name.strip()[:60],
            "tag": opt.tag.strip()[:28],
            "palette": [wall_hex, accent_hex, trim_hex],
            "wallFinish": wall_hex,
            "accentFinish": accent_hex,
            "terraceFeature": legacy_terrace,
            "effectiveTerrace": roof,
            "lockedFloors": floors,
            "lockedBhk": bhk,
            "summary": opt.summary.strip()[:175],
            "appliedOverrides": {
                "terraceFeature": legacy_terrace,
                "planters": dna["planters"],
                "sunBreakers": dna["sunBreakers"],
            },
            "dna": dna,
        })

    return results


# ==========================================================================
# API ENDPOINTS
# ==========================================================================
@app.get("/health")
async def health_check() -> dict[str, Any]:
    return {
        "status": "ok",
        "mode": "unlimited-3d-dna-v2",
        "geminiConfigured": bool(gemini_client),
        "model": GEMINI_MODEL,
    }


@app.post("/api/ai-architect")
async def ai_architect_endpoint(req: AIArchitectRequest) -> dict[str, Any]:
    if not gemini_client:
        raise HTTPException(status_code=503, detail="GEMINI_API_KEY is missing in .env.")

    cfg = req.currentConfig or {}
    floors = max(1, min(4, req.lockedStructure.floors if req.lockedStructure else int(cfg.get("floors", 2) or 2)))
    bhk = max(2, min(5, req.lockedStructure.bhk if req.lockedStructure else int(cfg.get("bhk", 3) or 3)))

    system_instruction = (
        "You are BuildSphere 3D's Generative Architectural DNA Engine. "
        f"The building structure is STRICTLY LOCKED at {floors} Floors and {bhk} BHK — NEVER alter floors or rooms. "
        "Invent ONLY custom 3D exterior DNA: custom bright daylight hex colors, facadeMode geometry, roofType silhouette, "
        "overhangDepth, finDensity, roofPitchDeg, staggerShift, and balcony details. "
        "Never use dark black/charcoal wallHex colors; keep walls bright and sunlit with expressive modern accentHex colors. "
        "Return 4 genuinely distinct concepts where EVERY option uses a DIFFERENT facadeMode, a DIFFERENT roofType, and a DIFFERENT hex palette."
    )

    user_content = (
        f"User exterior request: {req.prompt.strip()}\n"
        f"Locked structure: {floors} Floors, {bhk} BHK.\n"
        "Generate 4 unique custom 3D Exterior DNA concepts."
    )

    try:
        response = await gemini_client.aio.models.generate_content(
            model=GEMINI_MODEL,
            contents=user_content,
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                temperature=0.9,
                response_mime_type="application/json",
                response_schema=GeminiArchitectResponse,
            ),
        )

        parsed: Optional[GeminiArchitectResponse] = response.parsed
        if parsed is None and response.text:
            parsed = GeminiArchitectResponse.model_validate_json(response.text)

        if not parsed or not parsed.options:
            raise HTTPException(status_code=502, detail="Gemini returned an empty 3D DNA payload.")

        return {
            "replyText": parsed.replyText,
            "options": format_options(parsed.options, floors, bhk, req.brightDaylightOnly),
            "model": GEMINI_MODEL,
            "dnaVersion": 2,
            "lockedStructure": {"floors": floors, "bhk": bhk},
        }
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Gemini API error: {str(exc)}")


# ==========================================================================
# DRONE PHOTOGRAMMETRY ENDPOINT (OPEN-DRONE-MAP / SIMULATED FALLBACK)
# ==========================================================================
NODEODM_URL = os.getenv("NODEODM_URL", "http://localhost:3000")


@app.post("/api/drone/photogrammetry")
async def process_drone_images(images: List[UploadFile] = File(...)):
    """Forwards uploaded aerial photos to OpenDroneMap (NodeODM) for real 3D mesh/orthophoto generation."""
    try:
        import httpx

        async with httpx.AsyncClient(timeout=120.0) as client:
            init_res = await client.post(f"{NODEODM_URL}/task/new/init")
            task_uuid = init_res.json().get("uuid")

            files = [("images", (img.filename, await img.read(), img.content_type)) for img in images]
            await client.post(f"{NODEODM_URL}/task/new/upload/{task_uuid}", files=files)
            await client.post(f"{NODEODM_URL}/task/new/commit/{task_uuid}")

            return {
                "status": "processing",
                "engine": "OpenDroneMap (NodeODM)",
                "task_id": task_uuid,
                "note": "Poll /task/{uuid}/info for 3D textured model (.glb/.obj) and orthophoto.",
            }
    except Exception:
        return {
            "status": "simulated_fallback",
            "engine": "Client-Side Three.js Terrain",
            "note": "NodeODM server not running on port 3000. Using browser-based simulated 3D terrain reconstruction.",
        }