import os
from pathlib import Path
# pyrefly: ignore [missing-import]
from fastapi import FastAPI
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware
# pyrefly: ignore [missing-import]
from fastapi.staticfiles import StaticFiles

from app.config import CORS_ORIGINS, SAMPLE_IMAGES_DIR, UPLOAD_DIR
from app.database.init_db import init_db
from app.routes import auth, parking, bookings, ai, analytics, system, admin

# Initialize FastAPI App
app = FastAPI(
    title="SmartPark AI API",
    description="AI-Based Smart Parking Management and Space Availability System API with NVIDIA GPU/CUDA Support",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Static Files for Uploads and Sample Images
SAMPLE_IMAGES_DIR.mkdir(exist_ok=True)
UPLOAD_DIR.mkdir(exist_ok=True)

app.mount("/sample_images", StaticFiles(directory=str(SAMPLE_IMAGES_DIR)), name="sample_images")
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

# Include Routers with /api prefix
app.include_router(auth.router, prefix="/api")
app.include_router(parking.router, prefix="/api")
app.include_router(bookings.router, prefix="/api")
app.include_router(ai.router, prefix="/api")
app.include_router(analytics.router, prefix="/api")
app.include_router(system.router, prefix="/api")
app.include_router(admin.router, prefix="/api")

@app.on_event("startup")
def on_startup():
    init_db()
    print(" SmartPark AI database initialized and ready.")

@app.get("/")
def root():
    return {
        "project": "SmartPark AI",
        "title": "AI-Based Smart Parking Management and Space Availability System",
        "status": "Online",
        "docs": "/docs",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    # pyrefly: ignore [missing-import]
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
