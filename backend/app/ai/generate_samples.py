# pyrefly: ignore [missing-import]
import cv2
# pyrefly: ignore [missing-import]
import numpy as np
from pathlib import Path
from app.config import SAMPLE_IMAGES_DIR

def generate_sample_parking_lots():
    output_dir = SAMPLE_IMAGES_DIR
    output_dir.mkdir(exist_ok=True)

    w, h = 1000, 650

    car_colors = [
        (180, 40, 40),   # Deep Blue
        (30, 30, 200),   # Red
        (220, 220, 220), # Silver/White
        (40, 160, 40),   # Green
        (20, 20, 20),    # Black
        (160, 100, 20)   # Teal/Cyan
    ]

    # 1. Outdoor Commercial Lot (10 slots, 6 occupied)
    img1 = np.full((h, w, 3), (45, 52, 54), dtype=np.uint8) # Dark asphalt
    cv2.line(img1, (50, 80), (950, 80), (255, 255, 255), 4)
    cv2.line(img1, (50, 570), (950, 570), (255, 255, 255), 4)
    for x in range(80, 920, 50):
        cv2.line(img1, (x, 325), (x + 25, 325), (20, 210, 240), 3)

    occupied_top = [0, 1, 3, 4]
    for i in range(5):
        bx = 100 + i * 160
        cv2.rectangle(img1, (bx, 90), (bx + 140, 270), (255, 255, 255), 2)
        cv2.putText(img1, f"A-0{i+1}", (bx + 40, 120), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (180, 180, 180), 1)
        if i in occupied_top:
            c_color = car_colors[i % len(car_colors)]
            cv2.rectangle(img1, (bx + 15, 125), (bx + 125, 260), c_color, -1)
            cv2.rectangle(img1, (bx + 25, 140), (bx + 115, 200), (80, 80, 90), -1)
            cv2.circle(img1, (bx + 30, 255), 8, (0, 0, 0), -1)
            cv2.circle(img1, (bx + 110, 255), 8, (0, 0, 0), -1)

    occupied_bottom = [1, 2]
    for i in range(5):
        bx = 100 + i * 160
        cv2.rectangle(img1, (bx, 380), (bx + 140, 560), (255, 255, 255), 2)
        cv2.putText(img1, f"B-0{i+1}", (bx + 40, 545), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (180, 180, 180), 1)
        if i in occupied_bottom:
            c_color = car_colors[(i + 3) % len(car_colors)]
            cv2.rectangle(img1, (bx + 15, 390), (bx + 125, 525), c_color, -1)
            cv2.rectangle(img1, (bx + 25, 450), (bx + 115, 510), (80, 80, 90), -1)
            cv2.circle(img1, (bx + 30, 395), 8, (0, 0, 0), -1)
            cv2.circle(img1, (bx + 110, 395), 8, (0, 0, 0), -1)

    cv2.imwrite(str(output_dir / "sample_lot_1.jpg"), img1)

    # 2. Underground Garage (8 slots, 3 occupied)
    img2 = np.full((h, w, 3), (35, 38, 42), dtype=np.uint8)
    for px in [260, 580, 900]:
        cv2.rectangle(img2, (px - 20, 20), (px + 20, 60), (100, 110, 120), -1)
        cv2.rectangle(img2, (px - 20, 590), (px + 20, 630), (100, 110, 120), -1)
    
    for i in range(4):
        bx = 120 + i * 200
        cv2.rectangle(img2, (bx, 100), (bx + 160, 280), (0, 215, 255), 2)
        cv2.putText(img2, f"UG-10{i+1}", (bx + 40, 130), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 215, 255), 1)
        if i in [0, 2]:
            cv2.rectangle(img2, (bx + 20, 140), (bx + 140, 270), (200, 50, 50), -1)
            cv2.rectangle(img2, (bx + 30, 160), (bx + 130, 210), (50, 50, 50), -1)
        cv2.rectangle(img2, (bx, 370), (bx + 160, 550), (0, 215, 255), 2)
        cv2.putText(img2, f"UG-20{i+1}", (bx + 40, 530), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 215, 255), 1)
        if i == 1:
            cv2.rectangle(img2, (bx + 20, 380), (bx + 140, 510), (50, 180, 80), -1)
            cv2.rectangle(img2, (bx + 30, 430), (bx + 130, 480), (50, 50, 50), -1)

    cv2.imwrite(str(output_dir / "sample_lot_2.jpg"), img2)

    # 3. Mall Smart Parking (12 slots, 9 occupied)
    img3 = np.full((h, w, 3), (50, 50, 55), dtype=np.uint8)
    for i in range(6):
        bx = 80 + i * 140
        cv2.rectangle(img3, (bx, 80), (bx + 120, 260), (255, 255, 255), 2)
        cv2.putText(img3, f"M-{i+1:02d}", (bx + 35, 110), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (200, 200, 200), 1)
        if i in [0, 1, 2, 4, 5]:
            c = car_colors[i % len(car_colors)]
            cv2.rectangle(img3, (bx + 10, 120), (bx + 110, 250), c, -1)
            cv2.rectangle(img3, (bx + 20, 140), (bx + 100, 190), (60, 60, 60), -1)
        cv2.rectangle(img3, (bx, 390), (bx + 120, 570), (255, 255, 255), 2)
        cv2.putText(img3, f"M-{i+7:02d}", (bx + 35, 550), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (200, 200, 200), 1)
        if i in [0, 2, 3, 5]:
            c = car_colors[(i+2) % len(car_colors)]
            cv2.rectangle(img3, (bx + 10, 400), (bx + 110, 530), c, -1)
            cv2.rectangle(img3, (bx + 20, 440), (bx + 100, 490), (60, 60, 60), -1)

    cv2.imwrite(str(output_dir / "sample_lot_3.jpg"), img3)

    # 4. EV & VIP Dedicated Bay (6 slots, 2 occupied)
    img4 = np.full((h, w, 3), (30, 45, 45), dtype=np.uint8)
    for i in range(3):
        bx = 150 + i * 260
        cv2.rectangle(img4, (bx, 90), (bx + 200, 280), (50, 255, 150), 3)
        cv2.putText(img4, f"EV-0{i+1}", (bx + 60, 130), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (50, 255, 150), 2)
        if i == 0:
            cv2.rectangle(img4, (bx + 30, 140), (bx + 170, 270), (230, 230, 230), -1)
            cv2.rectangle(img4, (bx + 45, 160), (bx + 155, 210), (40, 40, 40), -1)
        cv2.rectangle(img4, (bx, 370), (bx + 200, 560), (255, 215, 0), 3)
        cv2.putText(img4, f"VIP-0{i+1}", (bx + 55, 540), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 215, 0), 2)
        if i == 1:
            cv2.rectangle(img4, (bx + 30, 385), (bx + 170, 515), (20, 20, 20), -1)
            cv2.rectangle(img4, (bx + 45, 435), (bx + 155, 485), (70, 70, 70), -1)

    cv2.imwrite(str(output_dir / "sample_lot_4.jpg"), img4)
    print(f"Sample images created in {output_dir}")

if __name__ == "__main__":
    generate_sample_parking_lots()
