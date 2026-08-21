import React, { useState } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  Cpu, 
  Zap, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp, 
  Car, 
  ShieldCheck,
  Code
} from 'lucide-react';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const vivaQuestions = [
    {
      q: '1. What is your project?',
      a: 'SmartPark AI is an AI-based smart parking management and space availability system. It allows drivers to view live slot occupancy, reserve parking bays, and generate digital access passes. It also incorporates a lightweight computer vision module that analyzes parking lot images to estimate available and occupied spaces.'
    },
    {
      q: '2. Why did you choose smart parking?',
      a: 'Urban drivers spend up to 20 minutes searching for parking, leading to traffic congestion, fuel wastage, and carbon emissions. Smart parking digitizes space discovery and eliminates search time.'
    },
    {
      q: '3. What problem does it solve?',
      a: 'It solves lack of parking visibility, double-booking disputes, inefficient lot utilization, and expensive physical sensor hardware dependencies by using software-driven allocation and camera AI.'
    },
    {
      q: '4. What is the role of AI in this system?',
      a: 'The AI module uses Computer Vision (PyTorch and YOLOv8-Nano) to analyze parking imagery. It identifies vehicles (cars, trucks, motorcycles) within parking coordinates and automatically computes space availability percentages.'
    },
    {
      q: '5. What is the role of NVIDIA?',
      a: 'NVIDIA GPUs provide high-throughput parallel compute capabilities. The deep learning neural network layers perform millions of matrix operations that run with significant speedup on NVIDIA CUDA cores compared to sequential CPU processing.'
    },
    {
      q: '6. What is CUDA?',
      a: 'CUDA (Compute Unified Device Architecture) is NVIDIA’s parallel computing platform and API model that enables developers to use NVIDIA GPUs for general purpose accelerated computing.'
    },
    {
      q: '7. Why did you use FastAPI for the backend?',
      a: 'FastAPI is a modern, high-performance Python framework built on Starlette and Pydantic. It provides native async/await support, automatic OpenAPI/Swagger documentation at /docs, and rapid JSON serialization.'
    },
    {
      q: '8. Why did you use React for the frontend?',
      a: 'React provides a modular, component-driven UI architecture with responsive state management. Paired with Vite, it delivers instant hot module reloading and sub-second page loads.'
    },
    {
      q: '9. Why did you use SQLite for the database?',
      a: 'SQLite is lightweight, serverless, zero-configuration, and stores data in a clean local relational file. It is ideal for prototyping and demonstration without requiring heavy external database services.'
    },
    {
      q: '10. What happens when a parking slot is booked?',
      a: 'When a user books an available slot, the system validates slot availability, generates a unique booking code (e.g. SPK-2026-XXXX), saves the booking record, and transitions the slot status from AVAILABLE to OCCUPIED.'
    },
    {
      q: '11. How is parking availability stored?',
      a: 'Parking availability is stored in the relational PARKING_SLOTS table with attributes: slot_number, zone, floor, slot_type, and status (AVAILABLE, OCCUPIED, RESERVED, MAINTENANCE).'
    },
    {
      q: '12. How does the AI module work?',
      a: 'The uploaded parking frame is converted to tensors, passed through the convolutional object detection model, which extracts bounding boxes and confidence scores for vehicles. An OpenCV annotation pipeline draws color-coded boxes and overlays summary telemetry directly onto the image.'
    },
    {
      q: '13. What happens if CUDA is unavailable?',
      a: 'The application detects whether torch.cuda.is_available() is True. If False, it seamlessly falls back to CPU computation without breaking any features or throwing errors.'
    },
    {
      q: '14. What are the limitations of the project?',
      a: 'AI accuracy can vary with extreme weather, heavy occlusions (trees/pillars), or low-light conditions. It does not interface with physical boom barrier hardware or live sensor hardware.'
    },
    {
      q: '15. What is the future scope?',
      a: 'Future expansions include IoT ultrasonic sensors, automatic number plate recognition (ANPR), mobile push notifications, edge computing on NVIDIA Jetson, and payment gateway integration.'
    },
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-16">
      
      {/* Header */}
      <div className="p-8 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brandAccent">
            <BookOpen className="w-4 h-4" />
            <span>Academic Project Documentation</span>
          </div>
          <h1 className="text-3xl font-black text-white">About SmartPark AI & Viva Guide</h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
            Comprehensive reference manual explaining the architecture, AI vision pipeline, NVIDIA acceleration, and ready-to-explain college viva exam answers.
          </p>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="p-8 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Code className="w-5 h-5 text-brandAccent" />
          <span>Technology Stack Architecture</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-brandAccent font-bold uppercase text-[10px]">Frontend</p>
            <p className="font-extrabold text-white text-sm">React 18 + Vite</p>
            <p className="text-slate-400">Tailwind CSS, Lucide Icons, Recharts Analytics</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-blue-400 font-bold uppercase text-[10px]">Backend</p>
            <p className="font-extrabold text-white text-sm">FastAPI + Python 3.11</p>
            <p className="text-slate-400">Uvicorn ASGI, JWT Auth, RESTful API Endpoints</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-purple-400 font-bold uppercase text-[10px]">AI / Vision</p>
            <p className="font-extrabold text-white text-sm">PyTorch + YOLOv8</p>
            <p className="text-slate-400">OpenCV Image Annotation, NumPy Space Estimator</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-emerald-400 font-bold uppercase text-[10px]">Database & Hardware</p>
            <p className="font-extrabold text-white text-sm">SQLite + CUDA</p>
            <p className="text-slate-400">SQLAlchemy ORM, NVIDIA GPU / CPU Fallback</p>
          </div>
        </div>
      </div>

      {/* 15 College Viva Exam Q&A Accordion */}
      <div className="p-8 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
            <HelpCircle className="w-4 h-4" />
            <span>Oral Examination Ready Answers</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">College Viva Q&A Guide</h2>
          <p className="text-xs text-slate-400">Click each question to view the technical explanation.</p>
        </div>

        <div className="space-y-3">
          {vivaQuestions.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-sm font-bold text-slate-200 hover:text-white transition-colors"
                >
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-brandAccent shrink-0 ml-2" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 ml-2" />}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 bg-slate-950/40">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Limitations & Future Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <AlertTriangle className="w-4 h-4" />
            <span>Project Limitations</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-400 list-disc list-inside leading-relaxed">
            <li>AI vision accuracy depends on camera angle, lighting, and resolution.</li>
            <li>Physical vehicle barriers and IoT gate hardware are simulated via software state.</li>
            <li>GPU acceleration requires compatible NVIDIA hardware and CUDA drivers.</li>
            <li>Designed primarily as an academic demonstration prototype.</li>
          </ul>
        </div>

        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-brandAccent font-bold text-sm">
            <Zap className="w-4 h-4" />
            <span>Future Scope</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-400 list-disc list-inside leading-relaxed">
            <li>Automatic Number Plate Recognition (ANPR) camera integration.</li>
            <li>Edge AI deployment on NVIDIA Jetson embedded kits.</li>
            <li>Integration with Stripe / UPI payment gateways.</li>
            <li>Mobile native companion application for iOS & Android.</li>
          </ul>
        </div>
      </div>

    </div>
  );
}
