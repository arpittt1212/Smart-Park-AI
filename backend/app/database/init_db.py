import datetime
# pyrefly: ignore [missing-import]
from sqlalchemy.orm import Session
from app.database.session import Base, engine, SessionLocal
from app.models.models import User, ParkingSlot, Booking, AIAnalysis, SystemLog
from app.utils.security import hash_password

def init_db():
    # Create all tables if they don't exist
    Base.metadata.create_all(bind=engine)

    db: Session = SessionLocal()
    try:
        # 1. Seed Users if not present
        admin_user = db.query(User).filter(User.email == "admin@smartpark.ai").first()
        if not admin_user:
            admin_user = User(
                full_name="SmartPark Administrator",
                email="admin@smartpark.ai",
                hashed_password=hash_password("admin123"),
                role="admin",
                phone="+1 (555) 019-2834"
            )
            db.add(admin_user)

        demo_user = db.query(User).filter(User.email == "user@smartpark.ai").first()
        if not demo_user:
            demo_user = User(
                full_name="Alex Mercer",
                email="user@smartpark.ai",
                hashed_password=hash_password("user123"),
                role="user",
                phone="+1 (555) 342-9901"
            )
            db.add(demo_user)
        
        db.commit()

        # Re-fetch users to get their IDs
        admin_user = db.query(User).filter(User.email == "admin@smartpark.ai").first()
        demo_user = db.query(User).filter(User.email == "user@smartpark.ai").first()

        # 2. Seed Parking Slots if empty
        if db.query(ParkingSlot).count() == 0:
            slots_data = []

            # Zone A: 10 slots (Ground Floor, Premium & EV)
            for i in range(1, 11):
                slot_num = f"A{i:02d}"
                slot_type = "EV Charging" if i in [1, 2] else ("VIP" if i in [3, 4] else "Standard")
                rate = 7.0 if slot_type == "EV Charging" else (8.5 if slot_type == "VIP" else 5.0)
                status = "OCCUPIED" if i in [3, 5, 8] else ("RESERVED" if i in [2] else "AVAILABLE")
                slots_data.append(ParkingSlot(
                    slot_number=slot_num,
                    zone="Zone A",
                    floor="Ground Floor",
                    slot_type=slot_type,
                    status=status,
                    hourly_rate=rate
                ))

            # Zone B: 10 slots (Ground Floor, Standard)
            for i in range(1, 11):
                slot_num = f"B{i:02d}"
                slot_type = "Handicapped" if i in [1, 2] else "Standard"
                rate = 4.5 if slot_type == "Handicapped" else 5.0
                status = "OCCUPIED" if i in [1, 4, 7, 9] else ("RESERVED" if i in [6] else "AVAILABLE")
                slots_data.append(ParkingSlot(
                    slot_number=slot_num,
                    zone="Zone B",
                    floor="Ground Floor",
                    slot_type=slot_type,
                    status=status,
                    hourly_rate=rate
                ))

            # Zone C: 10 slots (Level 1, Standard & Compact)
            for i in range(1, 11):
                slot_num = f"C{i:02d}"
                slot_type = "Standard"
                rate = 4.0
                status = "OCCUPIED" if i in [2, 6, 10] else "AVAILABLE"
                slots_data.append(ParkingSlot(
                    slot_number=slot_num,
                    zone="Zone C",
                    floor="Level 1",
                    slot_type=slot_type,
                    status=status,
                    hourly_rate=rate
                ))

            # Zone D: 10 slots (Level 2, Rooftop & EV)
            for i in range(1, 11):
                slot_num = f"D{i:02d}"
                slot_type = "EV Charging" if i in [9, 10] else "Standard"
                rate = 4.0
                status = "OCCUPIED" if i in [3, 5] else ("RESERVED" if i in [8] else "AVAILABLE")
                slots_data.append(ParkingSlot(
                    slot_number=slot_num,
                    zone="Zone D",
                    floor="Level 2",
                    slot_type=slot_type,
                    status=status,
                    hourly_rate=rate
                ))

            db.add_all(slots_data)
            db.commit()

        # 3. Seed initial sample Bookings if empty
        if db.query(Booking).count() == 0 and demo_user:
            today_str = datetime.date.today().strftime("%Y-%m-%d")
            yesterday_str = (datetime.date.today() - datetime.timedelta(days=1)).strftime("%Y-%m-%d")

            slot_a03 = db.query(ParkingSlot).filter(ParkingSlot.slot_number == "A03").first()
            slot_b01 = db.query(ParkingSlot).filter(ParkingSlot.slot_number == "B01").first()
            slot_c02 = db.query(ParkingSlot).filter(ParkingSlot.slot_number == "C02").first()
            slot_a05 = db.query(ParkingSlot).filter(ParkingSlot.slot_number == "A05").first()

            sample_bookings = [
                Booking(
                    booking_code="SPK-2026-8091",
                    user_id=demo_user.id,
                    slot_id=slot_a03.id if slot_a03 else 3,
                    vehicle_number="CA-88-NX-4412",
                    vehicle_type="SUV",
                    booking_date=today_str,
                    start_time="09:00",
                    duration_hours=3,
                    total_amount=25.5,
                    status="CONFIRMED",
                    notes="Front entrance parking requested"
                ),
                Booking(
                    booking_code="SPK-2026-7842",
                    user_id=demo_user.id,
                    slot_id=slot_b01.id if slot_b01 else 11,
                    vehicle_number="NY-21-KV-9011",
                    vehicle_type="Car",
                    booking_date=today_str,
                    start_time="11:30",
                    duration_hours=2,
                    total_amount=9.0,
                    status="CONFIRMED",
                    notes="Handicapped permit verified"
                ),
                Booking(
                    booking_code="SPK-2026-6129",
                    user_id=demo_user.id,
                    slot_id=slot_c02.id if slot_c02 else 22,
                    vehicle_number="TX-94-AB-1205",
                    vehicle_type="Motorcycle",
                    booking_date=yesterday_str,
                    start_time="14:00",
                    duration_hours=4,
                    total_amount=16.0,
                    status="COMPLETED",
                    notes="Level 1 bay"
                ),
                Booking(
                    booking_code="SPK-2026-5541",
                    user_id=demo_user.id,
                    slot_id=slot_a05.id if slot_a05 else 5,
                    vehicle_number="FL-77-ZQ-3390",
                    vehicle_type="Car",
                    booking_date=yesterday_str,
                    start_time="08:00",
                    duration_hours=5,
                    total_amount=25.0,
                    status="COMPLETED",
                    notes="Daily pass"
                ),
            ]
            db.add_all(sample_bookings)
            db.commit()

        # 4. System initial log
        if db.query(SystemLog).count() == 0:
            db.add(SystemLog(
                action="SYSTEM_INIT",
                details="SmartPark AI Database and Initial Slots initialized successfully",
                user_email="system@smartpark.ai"
            ))
            db.commit()

    finally:
        db.close()
