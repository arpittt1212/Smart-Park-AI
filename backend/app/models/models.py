import datetime
# pyrefly: ignore [missing-import]
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
# pyrefly: ignore [missing-import]
from sqlalchemy.orm import relationship
from app.database.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(20), default="user")  # "user" or "admin"
    phone = Column(String(30), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    bookings = relationship("Booking", back_populates="user", cascade="all, delete-orphan")


class ParkingSlot(Base):
    __tablename__ = "parking_slots"

    id = Column(Integer, primary_key=True, index=True)
    slot_number = Column(String(20), unique=True, index=True, nullable=False)  # e.g., A01, B02
    zone = Column(String(20), nullable=False, default="Zone A")                # Zone A, Zone B, Zone C, Zone D
    floor = Column(String(20), nullable=False, default="Ground")              # Ground, Level 1, Level 2
    slot_type = Column(String(30), nullable=False, default="Standard")        # Standard, EV Charging, Handicapped, VIP
    status = Column(String(20), nullable=False, default="AVAILABLE")          # AVAILABLE, OCCUPIED, RESERVED, MAINTENANCE
    hourly_rate = Column(Float, default=5.0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    bookings = relationship("Booking", back_populates="slot")


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    booking_code = Column(String(50), unique=True, index=True, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    slot_id = Column(Integer, ForeignKey("parking_slots.id"), nullable=False)
    
    vehicle_number = Column(String(30), nullable=False)
    vehicle_type = Column(String(30), nullable=False, default="Car")  # Car, Motorcycle, SUV, Other
    booking_date = Column(String(20), nullable=False)                 # YYYY-MM-DD
    start_time = Column(String(10), nullable=False)                   # HH:MM
    duration_hours = Column(Integer, default=2)
    total_amount = Column(Float, default=10.0)
    status = Column(String(20), default="CONFIRMED")                  # CONFIRMED, COMPLETED, CANCELLED
    notes = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="bookings")
    slot = relationship("ParkingSlot", back_populates="bookings")


class AIAnalysis(Base):
    __tablename__ = "ai_analyses"

    id = Column(Integer, primary_key=True, index=True)
    image_name = Column(String(255), nullable=False)
    image_path = Column(String(500), nullable=False)
    annotated_image_path = Column(String(500), nullable=True)
    total_spaces = Column(Integer, nullable=False, default=0)
    available_spaces = Column(Integer, nullable=False, default=0)
    occupied_spaces = Column(Integer, nullable=False, default=0)
    occupancy_rate = Column(Float, nullable=False, default=0.0)
    confidence = Column(Float, nullable=False, default=0.0)
    inference_time_ms = Column(Float, nullable=False, default=0.0)
    device_used = Column(String(100), nullable=False, default="CPU")
    is_cuda = Column(Boolean, default=False)
    detection_details = Column(Text, nullable=True)  # JSON string of detections
    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class SystemLog(Base):
    __tablename__ = "system_logs"

    id = Column(Integer, primary_key=True, index=True)
    action = Column(String(100), nullable=False)
    details = Column(String(500), nullable=True)
    user_email = Column(String(150), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
