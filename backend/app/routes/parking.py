from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.session import get_db
from app.models.models import ParkingSlot, SystemLog, User
from app.schemas.schemas import ParkingSlotResponse, ParkingSlotCreate, ParkingSlotUpdate
from app.utils.security import get_current_user, get_current_admin

router = APIRouter(prefix="/parking", tags=["Parking Slots"])

@router.get("/slots", response_model=List[ParkingSlotResponse])
def get_all_slots(
    zone: Optional[str] = None,
    status: Optional[str] = None,
    slot_type: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(ParkingSlot)
    if zone:
        query = query.filter(ParkingSlot.zone == zone)
    if status:
        query = query.filter(ParkingSlot.status == status)
    if slot_type:
        query = query.filter(ParkingSlot.slot_type == slot_type)
    
    return query.order_by(ParkingSlot.slot_number).all()

@router.get("/slots/{slot_id}", response_model=ParkingSlotResponse)
def get_slot_by_id(slot_id: int, db: Session = Depends(get_db)):
    slot = db.query(ParkingSlot).filter(ParkingSlot.id == slot_id).first()
    if not slot:
        raise HTTPException(status_code=404, detail="Parking slot not found")
    return slot

@router.post("/slots", response_model=ParkingSlotResponse, status_code=status.HTTP_201_CREATED)
def create_slot(
    slot_data: ParkingSlotCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    existing = db.query(ParkingSlot).filter(ParkingSlot.slot_number == slot_data.slot_number.upper().strip()).first()
    if existing:
        raise HTTPException(status_code=400, detail=f"Slot {slot_data.slot_number} already exists")

    new_slot = ParkingSlot(
        slot_number=slot_data.slot_number.upper().strip(),
        zone=slot_data.zone,
        floor=slot_data.floor,
        slot_type=slot_data.slot_type,
        status=slot_data.status,
        hourly_rate=slot_data.hourly_rate
    )
    db.add(new_slot)
    db.commit()
    db.refresh(new_slot)

    db.add(SystemLog(action="SLOT_CREATED", details=f"Admin created slot {new_slot.slot_number}", user_email=admin.email))
    db.commit()
    return new_slot

@router.put("/slots/{slot_id}", response_model=ParkingSlotResponse)
def update_slot(
    slot_id: int,
    slot_update: ParkingSlotUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    slot = db.query(ParkingSlot).filter(ParkingSlot.id == slot_id).first()
    if not slot:
        raise HTTPException(status_code=404, detail="Parking slot not found")

    if slot_update.status:
        slot.status = slot_update.status
    if slot_update.slot_type:
        slot.slot_type = slot_update.slot_type
    if slot_update.hourly_rate is not None:
        slot.hourly_rate = slot_update.hourly_rate
    if slot_update.zone:
        slot.zone = slot_update.zone
    if slot_update.floor:
        slot.floor = slot_update.floor

    db.commit()
    db.refresh(slot)

    db.add(SystemLog(action="SLOT_UPDATED", details=f"Slot {slot.slot_number} updated status={slot.status}", user_email=admin.email))
    db.commit()
    return slot
