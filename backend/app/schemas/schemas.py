# pyrefly: ignore [missing-import]
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
import datetime

# --- Auth Schemas ---
class UserRegister(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=6)
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str
    role: str
    phone: Optional[str] = None
    created_at: datetime.datetime

    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


# --- Parking Slot Schemas ---
class ParkingSlotBase(BaseModel):
    slot_number: str
    zone: str = "Zone A"
    floor: str = "Ground"
    slot_type: str = "Standard"
    status: str = "AVAILABLE"
    hourly_rate: float = 5.0

class ParkingSlotCreate(ParkingSlotBase):
    pass

class ParkingSlotUpdate(BaseModel):
    status: Optional[str] = None
    slot_type: Optional[str] = None
    hourly_rate: Optional[float] = None
    zone: Optional[str] = None
    floor: Optional[str] = None

class ParkingSlotResponse(ParkingSlotBase):
    id: int
    created_at: datetime.datetime
    updated_at: Optional[datetime.datetime] = None

    class Config:
        from_attributes = True


# --- Booking Schemas ---
class BookingCreate(BaseModel):
    slot_id: int
    vehicle_number: str = Field(..., min_length=3, max_length=30)
    vehicle_type: str = "Car"
    booking_date: str
    start_time: str
    duration_hours: int = Field(default=2, ge=1, le=24)
    notes: Optional[str] = None

class BookingResponse(BaseModel):
    id: int
    booking_code: str
    user_id: int
    slot_id: int
    vehicle_number: str
    vehicle_type: str
    booking_date: str
    start_time: str
    duration_hours: int
    total_amount: float
    status: str
    notes: Optional[str] = None
    created_at: datetime.datetime
    slot: Optional[ParkingSlotResponse] = None
    user: Optional[UserResponse] = None

    class Config:
        from_attributes = True


# --- AI Analysis Schemas ---
class DetectionBox(BaseModel):
    id: int
    label: str
    confidence: float
    box: List[int]  # [x1, y1, x2, y2]
    status: str     # "OCCUPIED" or "AVAILABLE"

class AIAnalysisResponse(BaseModel):
    id: Optional[int] = None
    image_name: str
    total_spaces: int
    available_spaces: int
    occupied_spaces: int
    occupancy_rate: float
    confidence: float
    inference_time_ms: float
    device_used: str
    is_cuda: bool
    annotated_image_url: Optional[str] = None
    detections: Optional[List[DetectionBox]] = []
    created_at: Optional[datetime.datetime] = None

    class Config:
        from_attributes = True

class AISampleItem(BaseModel):
    id: str
    title: str
    description: str
    thumbnail_url: str
    sample_path: str


# --- Analytics & System Schemas ---
class AnalyticsOverview(BaseModel):
    total_slots: int
    available_slots: int
    occupied_slots: int
    reserved_slots: int
    maintenance_slots: int
    occupancy_rate: float
    total_bookings: int
    today_bookings: int
    active_bookings: int
    total_revenue: float
    total_users: int

class SystemInfoResponse(BaseModel):
    os_name: str
    python_version: str
    pytorch_version: str
    cuda_available: bool
    cuda_version: Optional[str] = None
    device_name: str
    device_count: int
    vram_total_mb: Optional[float] = None
    vram_used_mb: Optional[float] = None
    cpu_cores: int
    ram_total_gb: float
    ram_used_gb: float
    ram_usage_percent: float
    status: str
