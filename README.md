# 🚗 SmartPark AI

**AI-Based Smart Parking Management and Real-Time Space Availability System**

An intelligent, full-stack parking management solution powered by Computer Vision (YOLOv8) with NVIDIA GPU/CUDA hardware acceleration, FastAPI backend, and modern React + Tailwind CSS frontend.

---

## 🌟 Key Features

- 🧠 **AI-Powered Parking Space Detection**: Real-time vehicle and vacant spot detection powered by YOLOv8 with automated bounding box annotations.
- ⚡ **CUDA / GPU Hardware Acceleration**: High-performance inference on NVIDIA GPUs with automatic CPU fallback.
- 🗺️ **Interactive Slot Map & Booking**: Visual grid with live slot occupancy status, EV charging indicators, and dynamic reservation workflows.
- 🔐 **Role-Based Authentication**: JWT-secured endpoints with dedicated roles for Users and Administrators.
- 📊 **Comprehensive Analytics & Heatmaps**: Revenue tracking, occupancy rate analytics, peak hour heatmaps, and system performance telemetry.
- 🧾 **Instant Receipts & Booking Codes**: Automated booking code generation, status tracking, and downloadable receipt cards.
- 🛠️ **Full-Stack One-Click Launcher**: Integrated batch scripts to run backend and frontend simultaneously.

---

## 🏗️ Architecture & Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python 3.10+)
- **Computer Vision / AI**: [Ultralytics YOLOv8](https://github.com/ultralytics/ultralytics), PyTorch (CUDA supported), OpenCV, Pillow
- **Database**: SQLite with SQLAlchemy ORM
- **Security**: OAuth2 / JWT (python-jose), Passlib (bcrypt)
- **Server**: Uvicorn ASGI

### Frontend
- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: Tailwind CSS, Lucide React icons
- **Data Visualization**: Recharts
- **State Management & Routing**: Context API, Single Page Architecture

---

## 📁 Project Structure

```
Smart-Park-AI/
├── backend/
│   ├── app/
│   │   ├── ai/              # YOLOv8 detector & sample generators
│   │   ├── database/        # SQLite engine & database seeders
│   │   ├── models/          # SQLAlchemy DB models
│   │   ├── routes/          # API endpoints (auth, parking, bookings, ai, analytics, system)
│   │   ├── schemas/         # Pydantic schemas
│   │   └── utils/           # GPU info & security helpers
│   ├── sample_images/       # Pre-loaded parking lot test images
│   ├── requirements.txt     # Python backend dependencies
│   ├── run.py               # Backend startup script
│   └── yolov8n.pt           # YOLOv8 nano model weights
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Auth & Toast context providers
│   │   ├── pages/           # Dashboard, Parking, AI Analysis, Analytics, Admin
│   │   └── services/        # API client & Axios/Fetch services
│   ├── package.json         # Frontend NPM dependencies
│   └── vite.config.js       # Vite configuration
├── start_all.bat            # One-click full-stack launcher
├── start_backend.bat        # Launch FastAPI backend
├── start_frontend.bat       # Launch React frontend
└── test_system.py           # End-to-end automated test suite
```

---

## 🚀 Getting Started

### Prerequisites
- **Python 3.10+** installed and added to PATH
- **Node.js 18+** & npm installed
- *(Optional)* NVIDIA GPU with CUDA drivers installed for hardware-accelerated AI inference

---

### Quick Start (Windows)

Simply double-click:
```bash
start_all.bat
```
This will launch both the FastAPI backend and Vite frontend development servers in separate terminal windows.

---

### Manual Setup

#### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
# source venv/bin/activate

pip install -r requirements.txt
python run.py
```
> The backend server will start at `http://localhost:8000`.  
> Interactive Swagger API docs will be available at `http://localhost:8000/docs`.

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
> The frontend application will start at `http://localhost:5173`.

---

## 🔑 Default Credentials

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@smartpark.ai` | `admin123` |
| **User** | `user@smartpark.ai` | `user123` |

*(You can also register a new user directly from the UI)*

---

## 🧪 Testing

Run the automated end-to-end test suite:
```bash
python test_system.py
```

---

## 📄 License

This project is licensed under the MIT License.
