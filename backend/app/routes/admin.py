# pyrefly: ignore [missing-import]
from fastapi import APIRouter, Depends, HTTPException, status
# pyrefly: ignore [missing-import]
from sqlalchemy.orm import Session
from typing import List
from app.database.session import get_db
from app.models.models import User, ParkingSlot, Booking, SystemLog
from app.schemas.schemas import UserResponse
from app.utils.security import get_current_admin

router = APIRouter(prefix="/admin", tags=["Admin Management"])

@router.get("/users", response_model=List[UserResponse])
def get_all_users(admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    return db.query(User).order_by(User.created_at.desc()).all()

@router.post("/reset-slots")
def reset_slots_to_default(admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    # Reset all slots to available except a few sample occupied
    slots = db.query(ParkingSlot).all()
    for s in slots:
        # Keep a realistic baseline: odd numbers in Zone A occupied, etc.
        if s.slot_number in ["A03", "A05", "B01", "B04", "B07", "C02", "C06", "D03"]:
            s.status = "OCCUPIED"
        elif s.slot_number in ["A02", "B06", "D08"]:
            s.status = "RESERVED"
        else:
            s.status = "AVAILABLE"
    
    db.commit()

    db.add(SystemLog(
        action="ADMIN_RESET_SLOTS",
        details="Admin reset parking slots to standard demonstration baseline",
        user_email=admin.email
    ))
    db.commit()

    return {"message": "Parking slots reset to default demonstration baseline"}
