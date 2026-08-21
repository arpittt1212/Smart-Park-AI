from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.schemas import SystemInfoResponse
from app.utils.gpu_info import get_system_hardware_info
from app.models.models import SystemLog

router = APIRouter(prefix="/system", tags=["System & GPU"])

@router.get("/info", response_model=SystemInfoResponse)
def get_system_info():
    info = get_system_hardware_info()
    return info

@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "SmartPark AI Backend",
        "version": "1.0.0"
    }

@router.get("/logs")
def get_system_logs(limit: int = 15, db: Session = Depends(get_db)):
    logs = db.query(SystemLog).order_by(SystemLog.created_at.desc()).limit(limit).all()
    return logs
