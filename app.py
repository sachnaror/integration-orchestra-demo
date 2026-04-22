from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()
BASE_DIR = Path(__file__).resolve().parent
WEB_DIR = BASE_DIR / "web"

app.mount("/static", StaticFiles(directory=WEB_DIR), name="static")


@app.get("/")
def home() -> FileResponse:
    return FileResponse(WEB_DIR / "index.html")


@app.get("/api/pitch")
def interview_pitch() -> dict:
    return {
        "one_liner": (
            "Jitterbit is a low-code integration platform that connects systems, "
            "automates workflows, and exposes them as secure APIs for real-time operations."
        ),
        "flow": "System A -> Jitterbit -> Transform -> API -> System B",
        "use_cases": [
            "Order-to-cash automation",
            "CRM-ERP synchronization",
            "Supply chain visibility",
        ],
    }
