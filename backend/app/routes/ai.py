import os
import shutil
import json
from pathlib import Path
from typing import List, Optional
# pyrefly: ignore [missing-import]
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
# pyrefly: ignore [missing-import]
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.config import UPLOAD_DIR, SAMPLE_IMAGES_DIR
from app.models.models import AIAnalysis, SystemLog
from app.schemas.schemas import AIAnalysisResponse, AISampleItem
from app.ai.detector import analyze_parking_image, benchmark_inference

router = APIRouter(prefix="/ai", tags=["AI Parking Analysis"])

@router.get("/samples", response_model=List[AISampleItem])
def get_sample_images():
    return [
        {
            "id": "sample_1",
            "title": "Commercial Ground Lot",
            "description": "Standard 10-bay commercial parking area with mixed sedan occupancy.",
            "thumbnail_url": "/sample_images/sample_lot_1.jpg",
            "sample_path": str(SAMPLE_IMAGES_DIR / "sample_lot_1.jpg")
        },
        {
            "id": "sample_2",
            "title": "Underground Concrete Bay",
            "description": "Subterranean multi-pillar garage with high parking availability.",
            "thumbnail_url": "/sample_images/sample_lot_2.jpg",
            "sample_path": str(SAMPLE_IMAGES_DIR / "sample_lot_2.jpg")
        },
        {
            "id": "sample_3",
            "title": "Shopping Mall Complex",
            "description": "High-density 12-slot retail parking lot near full capacity.",
            "thumbnail_url": "/sample_images/sample_lot_3.jpg",
            "sample_path": str(SAMPLE_IMAGES_DIR / "sample_lot_3.jpg")
        },
        {
            "id": "sample_4",
            "title": "EV Charging & VIP Bay",
            "description": "Dedicated green EV charging slots and executive parking layout.",
            "thumbnail_url": "/sample_images/sample_lot_4.jpg",
            "sample_path": str(SAMPLE_IMAGES_DIR / "sample_lot_4.jpg")
        }
    ]

@router.post("/analyze", response_model=AIAnalysisResponse)
async def analyze_image(
    file: Optional[UploadFile] = File(None),
    sample_id: Optional[str] = Form(None),
    device_preference: Optional[str] = Form(None),
    db: Session = Depends(get_db)
):
    target_image_path = None
    original_filename = ""

    if file and file.filename:
        # Validate extension
        ext = Path(file.filename).suffix.lower()
        if ext not in [".jpg", ".jpeg", ".png", ".webp", ".bmp"]:
            raise HTTPException(status_code=400, detail="Unsupported image format. Please upload JPG, PNG or WEBP.")
        
        # Save file to uploads
        save_path = UPLOAD_DIR / f"upload_{file.filename}"
        with open(save_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        target_image_path = str(save_path)
        original_filename = file.filename
    elif sample_id:
        sample_map = {
            "sample_1": "sample_lot_1.jpg",
            "sample_2": "sample_lot_2.jpg",
            "sample_3": "sample_lot_3.jpg",
            "sample_4": "sample_lot_4.jpg"
        }
        if sample_id not in sample_map:
            raise HTTPException(status_code=400, detail="Invalid sample_id provided")
        
        sample_file = SAMPLE_IMAGES_DIR / sample_map[sample_id]
        if not sample_file.exists():
            raise HTTPException(status_code=404, detail="Sample image file not found")
        
        target_image_path = str(sample_file)
        original_filename = sample_map[sample_id]
    else:
        raise HTTPException(status_code=400, detail="Either an image file or sample_id must be provided")

    try:
        # Run AI detection
        result = analyze_parking_image(target_image_path, force_device=device_preference)

        # Save to DB
        analysis_record = AIAnalysis(
            image_name=original_filename,
            image_path=target_image_path,
            annotated_image_path=result["annotated_image_url"],
            total_spaces=result["total_spaces"],
            available_spaces=result["available_spaces"],
            occupied_spaces=result["occupied_spaces"],
            occupancy_rate=result["occupancy_rate"],
            confidence=result["confidence"],
            inference_time_ms=result["inference_time_ms"],
            device_used=result["device_used"],
            is_cuda=result["is_cuda"],
            detection_details=json.dumps(result["detections"])
        )
        db.add(analysis_record)
        db.commit()
        db.refresh(analysis_record)

        result["id"] = analysis_record.id
        result["created_at"] = analysis_record.created_at

        # Log action
        db.add(SystemLog(
            action="AI_ANALYSIS_COMPLETED",
            details=f"Analyzed {original_filename} on {result['device_used']} in {result['inference_time_ms']}ms"
        ))
        db.commit()

        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error performing AI analysis: {str(e)}")

@router.get("/history", response_model=List[AIAnalysisResponse])
def get_ai_history(limit: int = 10, db: Session = Depends(get_db)):
    records = db.query(AIAnalysis).order_by(AIAnalysis.created_at.desc()).limit(limit).all()
    history = []
    for r in records:
        detections = []
        if r.detection_details:
            try:
                detections = json.loads(r.detection_details)
            except Exception:
                pass
        history.append({
            "id": r.id,
            "image_name": r.image_name,
            "total_spaces": r.total_spaces,
            "available_spaces": r.available_spaces,
            "occupied_spaces": r.occupied_spaces,
            "occupancy_rate": r.occupancy_rate,
            "confidence": r.confidence,
            "inference_time_ms": r.inference_time_ms,
            "device_used": r.device_used,
            "is_cuda": r.is_cuda,
            "annotated_image_url": r.annotated_image_path,
            "detections": detections,
            "created_at": r.created_at
        })
    return history

@router.post("/benchmark")
def run_benchmark():
    sample_file = SAMPLE_IMAGES_DIR / "sample_lot_1.jpg"
    if not sample_file.exists():
        raise HTTPException(status_code=404, detail="Benchmark test image not found")
    
    benchmark_res = benchmark_inference(str(sample_file), runs=2)
    return benchmark_res
