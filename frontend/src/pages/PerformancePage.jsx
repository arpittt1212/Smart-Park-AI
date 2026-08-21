import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { 
  Gauge, 
  Cpu, 
  Zap, 
  Activity, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Play, 
  ShieldCheck,
  Server,
  RefreshCw
} from 'lucide-react';

export default function PerformancePage() {
  const { showToast } = useToast();
  const [sysInfo, setSysInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Benchmark state
  const [benchmarking, setBenchmarking] = useState(false);
  const [benchmarkResult, setBenchmarkResult] = useState(null);

  const fetchSystemInfo = async () => {
    try {
      const data = await api.getSystemInfo();
      setSysInfo(data);
    } catch (err) {
      showToast('Error loading system hardware info', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSystemInfo();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchSystemInfo();
  };

  const handleRunBenchmark = async () => {
    setBenchmarking(true);
    setBenchmarkResult(null);
    try {
      const res = await api.runBenchmark();
      setBenchmarkResult(res);
      showToast('Benchmark completed successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Benchmark run failed', 'error');
    } finally {
      setBenchmarking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-300">Auditing NVIDIA Hardware & CUDA Runtime...</p>
      </div>
    );
  }

  const isCuda = sysInfo?.cuda_available;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brandAccent">
            <Gauge className="w-4 h-4" />
            <span>NVIDIA Hardware & Inference Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">AI & Hardware Performance</h1>
          <p className="text-xs text-slate-400">
            Real-time GPU/CPU acceleration metrics, CUDA runtime environment, and live CV benchmarking.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-bold text-slate-200 hover:text-white transition-all shadow"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-brandAccent ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Refreshing...' : 'Refresh Hardware'}</span>
        </button>
      </div>

      {/* Hardware Status Banner */}
      <div className={`p-6 rounded-3xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
        isCuda
          ? 'bg-teal-950/40 border-teal-500/40 shadow-glow-teal'
          : 'bg-slate-900/80 border-slate-800'
      }`}>
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
            isCuda ? 'bg-teal-500/20 text-brandAccent border border-teal-500/30' : 'bg-slate-800 text-slate-400'
          }`}>
            {isCuda ? <Zap className="w-8 h-8" /> : <Cpu className="w-8 h-8" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-white">{sysInfo?.device_name}</h2>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                isCuda ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-300'
              }`}>
                {isCuda ? 'CUDA Enabled' : 'CPU Mode'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              PyTorch Architecture: <span className="font-mono text-teal-300">{sysInfo?.pytorch_version}</span>
              {sysInfo?.cuda_version && ` • CUDA Toolkit: ${sysInfo.cuda_version}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center min-w-[120px]">
            <p className="text-[10px] text-slate-400 font-bold uppercase">CPU Cores</p>
            <p className="text-lg font-black text-white">{sysInfo?.cpu_cores} Logical</p>
          </div>
          <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center min-w-[120px]">
            <p className="text-[10px] text-slate-400 font-bold uppercase">System RAM</p>
            <p className="text-lg font-black text-white">{sysInfo?.ram_used_gb} / {sysInfo?.ram_total_gb} GB</p>
          </div>
          {isCuda && sysInfo?.vram_total_mb && (
            <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-center min-w-[120px]">
              <p className="text-[10px] text-teal-400 font-bold uppercase">GPU VRAM</p>
              <p className="text-lg font-black text-teal-300">{(sysInfo.vram_total_mb / 1024).toFixed(1)} GB</p>
            </div>
          )}
        </div>
      </div>

      {/* Live Benchmark Suite */}
      <div className="p-8 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-brandAccent uppercase tracking-wider">Comparative Benchmarking</span>
            <h3 className="text-xl font-bold text-white mt-0.5">Live Computer Vision Benchmark Suite</h3>
            <p className="text-xs text-slate-400">
              Executes actual multi-pass YOLOv8 / PyTorch inference across CPU and NVIDIA GPU to measure runtime latency.
            </p>
          </div>

          <button
            onClick={handleRunBenchmark}
            disabled={benchmarking}
            className="px-6 py-3 rounded-2xl bg-brandPrimary hover:bg-brandAccent text-slate-950 font-extrabold text-sm shadow-glow-teal hover:scale-105 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {benchmarking ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Running Comparative Benchmark...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Run Live Benchmark Test</span>
              </>
            )}
          </button>
        </div>

        {/* Benchmark Results Display */}
        {benchmarkResult && (
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">Measured Benchmark Results</p>
              <span className="text-xs font-bold text-brandAccent px-2.5 py-1 rounded-lg bg-teal-950/60 border border-teal-500/30">
                {benchmarkResult.speedup_factor}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* CPU Metric */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-slate-400" /> CPU Mode
                  </span>
                  <span className="text-xs font-mono text-slate-400">{benchmarkResult.cpu_avg_ms} ms avg</span>
                </div>
                <p className="text-2xl font-black text-white">{benchmarkResult.cpu_avg_ms} ms</p>
                <p className="text-[10px] text-slate-500">Min latency: {benchmarkResult.cpu_min_ms} ms</p>
              </div>

              {/* GPU Metric */}
              <div className="p-4 rounded-xl bg-teal-950/30 border border-teal-500/30 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-brandAccent" /> NVIDIA GPU (CUDA)
                  </span>
                  <span className="text-xs font-mono text-teal-300">
                    {benchmarkResult.gpu_avg_ms ? `${benchmarkResult.gpu_avg_ms} ms avg` : 'N/A'}
                  </span>
                </div>
                <p className="text-2xl font-black text-brandAccent">
                  {benchmarkResult.gpu_avg_ms ? `${benchmarkResult.gpu_avg_ms} ms` : 'CPU Only'}
                </p>
                <p className="text-[10px] text-teal-400/80">
                  {benchmarkResult.gpu_min_ms ? `Min latency: ${benchmarkResult.gpu_min_ms} ms` : 'No GPU available'}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Technical Architecture & Viva Explanation Box */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-brandAccent flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white">Why CUDA Matters in CV</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Computer vision convolutional neural networks execute billions of matrix multiplications. NVIDIA CUDA parallelizes these tensor operations across thousands of CUDA cores.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white">Graceful CPU Fallback</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            When hardware lacks a discrete NVIDIA GPU, the SmartPark AI engine automatically redirects tensor tensors to PyTorch CPU device kernels without throwing runtime errors.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white">Lightweight Model Footprint</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            SmartPark AI utilizes YOLOv8-Nano and Edge Vision estimators (~6MB weights) ensuring instant loading and sub-50ms inference suitable for real-time parking gates.
          </p>
        </div>
      </div>

    </div>
  );
}
