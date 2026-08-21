import React, { useEffect, useState } from 'react';
import { Cpu, Zap, Activity } from 'lucide-react';
import { api } from '../services/api';

export default function CudaBadge() {
  const [sysInfo, setSysInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const info = await api.getSystemInfo();
        setSysInfo(info);
      } catch (e) {
        console.error('Failed to load system info for CUDA badge', e);
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-slate-400">
        <Activity className="w-3.5 h-3.5 animate-spin text-brandAccent" />
        <span>Checking Hardware...</span>
      </div>
    );
  }

  const isCuda = sysInfo?.cuda_available;

  return (
    <div
      title={isCuda ? `${sysInfo.device_name} (CUDA ${sysInfo.cuda_version || 'Supported'})` : 'PyTorch running on CPU Fallback'}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
        isCuda
          ? 'bg-teal-950/60 border-teal-500/40 text-teal-300 shadow-glow-teal'
          : 'bg-slate-800/80 border-slate-700 text-slate-300'
      }`}
    >
      {isCuda ? (
        <>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brandAccent"></span>
          </span>
          <Zap className="w-3.5 h-3.5 text-brandAccent" />
          <span className="font-semibold tracking-wide">NVIDIA CUDA: Active</span>
        </>
      ) : (
        <>
          <Cpu className="w-3.5 h-3.5 text-slate-400" />
          <span>Device: CPU</span>
        </>
      )}
    </div>
  );
}
