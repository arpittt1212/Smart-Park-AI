import random
import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.session import get_db
from app.models.models import Booking, ParkingSlot, User, SystemLog
from app.schemas.schemas import BookingCreate, BookingResponse
from app.utils.security import get_current_user

router = APIRouter(prefix="/bookings", tags=["Bookings"])

@router.get("", response_model=List[BookingResponse])
def get_bookings(
    status: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Booking)
    # If standard user, show only their bookings; if admin, show all bookings
    if current_user.role != "admin":
        query = query.filter(Booking.user_id == current_user.id)
    
    if status:
        query = query.filter(Booking.status == status.upper())

    return query.order_by(Booking.created_at.desc()).all()

@router.get("/{booking_id}", response_model=BookingResponse)
def get_booking_by_id(
    booking_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    if current_user.role != "admin" and booking.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this booking")

    return booking

@router.post("", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
def create_booking(
    booking_data: BookingCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    slot = db.query(ParkingSlot).filter(ParkingSlot.id == booking_data.slot_id).first()
    if not slot:
        raise HTTPException(status_code=404, detail="Selected parking slot does not exist")

    if slot.status != "AVAILABLE":
        raise HTTPException(
            status_code=400,
            detail=f"Slot {slot.slot_number} is currently {slot.status.lower()} and cannot be reserved"
        )

    # Generate unique booking code
    random_num = random.randint(1000, 9999)
    booking_code = f"SPK-{datetime.date.today().year}-{random_num}"

    # Calculate total fee
    total_fee = round(slot.hourly_rate * booking_data.duration_hours, 2)

    # Create booking
    new_booking = Booking(
        booking_code=booking_code,
        user_id=current_user.id,
        slot_id=slot.id,
        vehicle_number=booking_data.vehicle_number.upper().strip(),
        vehicle_type=booking_data.vehicle_type,
        booking_date=booking_data.booking_date,
        start_time=booking_data.start_time,
        duration_hours=booking_data.duration_hours,
        total_amount=total_fee,
        status="CONFIRMED",
        notes=booking_data.notes
    )

    # Update slot status to OCCUPIED
    slot.status = "OCCUPIED"

    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    # Log action
    db.add(SystemLog(
        action="BOOKING_CREATED",
        details=f"Booking {booking_code} created for slot {slot.slot_number} by {current_user.email}",
        user_email=current_user.email
    ))
    db.commit()

    return new_booking

@router.put("/{booking_id}/cancel", response_model=BookingResponse)
def cancel_booking(
    booking_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    if current_user.role != "admin" and booking.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to cancel this booking")

    if booking.status == "CANCELLED":
        raise HTTPException(status_code=400, detail="This booking has already been cancelled")

    # Update booking status
    booking.status = "CANCELLED"

    # Release slot back to AVAILABLE
    slot = db.query(ParkingSlot).filter(ParkingSlot.id == booking.slot_id).first()
    if slot:
        slot.status = "AVAILABLE"

    db.commit()
    db.refresh(booking)

    # Log action
    db.add(SystemLog(
        action="BOOKING_CANCELLED",
        details=f"Booking {booking.booking_code} cancelled and slot released",
        user_email=current_user.email
    ))
    db.commit()

    return booking
