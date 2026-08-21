import React from 'react';
import { 
  Car, 
  Sparkles, 
  Grid, 
  BarChart3, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Gauge
} from 'lucide-react';
import CudaBadge from '../components/CudaBadge';

export default function LandingPage({ onNavigate }) {
  const features = [
    {
      title: 'Smart Parking',
      desc: 'Real-time multi-zone slot allocation and status tracking across Ground, Level 1, and Level 2.',
      icon: Grid,
      color: 'text-brandAccent',
      bg: 'bg-teal-500/10 border-teal-500/30',
    },
    {
      title: 'Space Availability',
      desc: 'Instant visual representation of Available, Occupied, and Reserved slots with interactive slot maps.',
      icon: Layers,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/30',
    },
    {
      title: 'Easy Booking',
      desc: 'Frictionless reservation workflow with vehicle plate validation, duration sliders, and digital passes.',
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/30',
    },
    {
      title: 'AI Analysis',
      desc: 'Lightweight Computer Vision pipeline detecting parking occupancy and bounding boxes from lot imagery.',
      icon: Sparkles,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/30',
    },
    {
      title: 'Parking Analytics',
      desc: 'Deep operational insights with occupancy heatmaps, vehicle breakdown, peak hours, and revenue KPIs.',
      icon: BarChart3,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/30',
    },
  ];

  const steps = [
    { num: '01', title: 'Check Availability', desc: 'Browse live parking bays and filter by zone, vehicle type, or EV charging stations.' },
    { num: '02', title: 'Select & Reserve', desc: 'Pick your preferred bay and enter vehicle registration details with desired duration.' },
    { num: '03', title: 'Get Digital Pass', desc: 'Receive an instant QR verification code for barrier gate entry and automated verification.' },
    { num: '04', title: 'AI Space Telemetry', desc: 'Automated camera analytics process parking imagery to refresh availability instantly.' },
  ];

  return (
    <div className="min-h-screen bg-darkBg text-slate-100 flex flex-col justify-between">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Glow Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brandPrimary/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Pill */}
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-teal-500/30 shadow-glow-teal text-xs font-semibold text-teal-300">
              <Zap className="w-3.5 h-3.5 text-brandAccent animate-pulse" />
              <span>NVIDIA GPU / CUDA Accelerated Computer Vision</span>
            </div>
          </div>

          {/* Main Title & Subtitle */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-none">
              SmartPark <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary via-brandAccent to-emerald-300">AI</span>
            </h1>
            
            <p className="text-lg sm:text-2xl font-bold text-slate-200 max-w-3xl mx-auto">
              AI-Based Smart Parking Management and Space Availability System
            </p>

            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Intelligent slot reservations, live space analytics, and lightweight computer vision space occupancy analysis powered by PyTorch and NVIDIA CUDA acceleration.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onNavigate('/register')}
                className="px-8 py-4 rounded-2xl bg-brandPrimary hover:bg-brandAccent text-slate-950 font-extrabold text-base shadow-glow-teal hover:scale-105 transition-all duration-200 flex items-center gap-2 group"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('/login')}
                className="px-8 py-4 rounded-2xl bg-cardBg hover:bg-slate-800 text-white font-bold text-base border border-slate-700 hover:border-slate-600 transition-all duration-200"
              >
                Live Demo Sign In
              </button>

              <button
                onClick={() => onNavigate('/about')}
                className="px-6 py-4 rounded-2xl bg-slate-900/60 hover:bg-slate-900 text-slate-300 font-semibold text-sm border border-slate-800 transition-all"
              >
                Viva & Architecture Guide
              </button>
            </div>

            {/* Quick Demo Credentials hint */}
            <div className="pt-2 flex items-center justify-center gap-3 text-xs text-slate-400">
              <span>Quick Demo Access:</span>
              <span className="font-mono bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-teal-300">user@smartpark.ai / user123</span>
            </div>
          </div>

          {/* Live System Specs Preview Banner */}
          <div className="mt-16 max-w-5xl mx-auto p-6 rounded-3xl bg-cardBg/90 border border-slate-800 shadow-2xl backdrop-blur-xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Live Capacity</p>
              <p className="text-2xl font-black text-white mt-1">40 Slots</p>
              <p className="text-[11px] text-teal-400 font-medium">4 Multi-Zones</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">AI Pipeline</p>
              <p className="text-2xl font-black text-white mt-1">PyTorch / CV</p>
              <p className="text-[11px] text-teal-400 font-medium">YOLOv8 & Edge Vision</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Hardware Engine</p>
              <p className="text-2xl font-black text-white mt-1">NVIDIA / CPU</p>
              <p className="text-[11px] text-teal-400 font-medium">Auto CUDA Detection</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">API Response</p>
              <p className="text-2xl font-black text-white mt-1">&lt; 15 ms</p>
              <p className="text-[11px] text-teal-400 font-medium">FastAPI Asynchronous</p>
            </div>
          </div>

        </div>
      </div>

      {/* Feature Cards Section */}
      <div className="py-20 bg-slate-950/60 border-t border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-brandAccent uppercase tracking-wider">Modular Platform</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Engineered for Seamless Smart Mobility</h2>
            <p className="text-sm text-slate-400 mt-2">Comprehensive suite of parking space intelligence tools.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`p-6 rounded-3xl bg-cardBg border border-slate-800 hover:border-teal-500/40 transition-all duration-300 hover:-translate-y-1 shadow-glow-card ${
                    idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className={`w-12 h-12 rounded-2xl ${feat.bg} flex items-center justify-center mb-5`}>
                    <Icon className={`w-6 h-6 ${feat.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* 4-Step Process */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-brandAccent uppercase tracking-wider">Operational Workflow</span>
          <h2 className="text-3xl font-extrabold text-white mt-1">How SmartPark AI Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="p-6 rounded-2xl bg-cardBg border border-slate-800 relative">
              <span className="text-3xl font-black text-brandAccent/40 block mb-2">{step.num}</span>
              <h4 className="text-base font-bold text-white mb-1.5">{step.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Footer Section */}
      <div className="border-t border-slate-800 bg-slate-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-brandAccent" />
            <span className="font-semibold text-slate-300">SmartPark AI</span>
            <span>— AI-Based Smart Parking Management</span>
          </div>
          <p>© 2026 SmartPark AI Project. Academic Full-Stack Demonstration.</p>
        </div>
      </div>

    </div>
  );
}
