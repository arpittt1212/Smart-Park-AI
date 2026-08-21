import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { 
  Sparkles, 
  UploadCloud, 
  Image as ImageIcon, 
  Cpu, 
  Zap, 
  Clock, 
  ShieldCheck, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  ArrowRight,
  Maximize2
} from 'lucide-react';

export default function AiAnalysisPage() {
  const { showToast } = useToast();

  const [samples, setSamples] = useState([]);
  const [selectedSampleId, setSelectedSampleId] = useState('sample_1');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('/sample_images/sample_lot_1.jpg');
  
  const [devicePreference, setDevicePreference] = useState(''); // '' (Auto), 'cuda', 'cpu'
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  // Fetch samples and history on mount
  useEffect(() => {
    const initPage = async () => {
      try {
        const [sampleList, historyList] = await Promise.all([
          api.getAiSamples(),
          api.getAiHistory(5)
        ]);
        setSamples(sampleList);
        setHistory(historyList);
        
        // Auto-run first sample for instant demo
        if (historyList && historyList.length > 0) {
          setResult(historyList[0]);
        }
      } catch (err) {
        console.error('Error initializing AI page:', err);
      } finally {
        setHistoryLoading(false);
      }
    };
    initPage();
  }, []);

  const handleSelectSample = (sample) => {
    setSelectedSampleId(sample.id);
    setSelectedFile(null);
    setPreviewUrl(sample.thumbnail_url);
    setResult(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setSelectedSampleId('');
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setResult(null);

    const formData = new FormData();
    if (selectedFile) {
      formData.append('file', selectedFile);
    } else if (selectedSampleId) {
      formData.append('sample_id', selectedSampleId);
    } else {
      showToast('Please select or upload a parking image', 'error');
      setAnalyzing(false);
      return;
    }

    if (devicePreference) {
      formData.append('device_preference', devicePreference);
    }

    try {
      const res = await api.analyzeAi(formData);
      setResult(res);
      showToast(`Analysis completed in ${res.inference_time_ms} ms using ${res.device_used}!`, 'success');
      // Refresh history
      const updatedHistory = await api.getAiHistory(5);
      setHistory(updatedHistory);
    } catch (err) {
      showToast(err.message || 'AI analysis failed', 'error');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
            <Sparkles className="w-4 h-4" />
            <span>Computer Vision & PyTorch Deep Learning</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">AI Parking Space Analysis</h1>
          <p className="text-xs text-slate-400">
            Automated parking occupancy detection with bounding boxes, confidence scoring, and NVIDIA CUDA acceleration.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Device Preference Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-700 text-xs">
            <span className="text-[10px] text-slate-400 px-2 font-semibold">Compute:</span>
            <button
              onClick={() => setDevicePreference('')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                devicePreference === '' ? 'bg-brandPrimary text-slate-950 shadow-glow-teal' : 'text-slate-400 hover:text-white'
              }`}
            >
              Auto
            </button>
            <button
              onClick={() => setDevicePreference('cuda')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                devicePreference === 'cuda' ? 'bg-teal-500 text-slate-950 shadow-glow-teal' : 'text-slate-400 hover:text-white'
              }`}
            >
              GPU (CUDA)
            </button>
            <button
              onClick={() => setDevicePreference('cpu')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                devicePreference === 'cpu' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              CPU
            </button>
          </div>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Sample Picker & Upload Controls (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Preset Sample Lots */}
          <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-brandAccent" />
                <span>1. Select Demonstration Parking Bay</span>
              </h3>
              <span className="text-[10px] font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                Bundled Sets
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {samples.map((sample) => (
                <div
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className={`p-2.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    selectedSampleId === sample.id
                      ? 'border-brandPrimary bg-teal-950/40 ring-1 ring-brandPrimary shadow-glow-teal'
                      : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                  }`}
                >
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 mb-2">
                    <img
                      src={sample.thumbnail_url}
                      alt={sample.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-bold text-white truncate">{sample.title}</p>
                  <p className="text-[10px] text-slate-400 line-clamp-1">{sample.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upload Custom Image */}
          <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <UploadCloud className="w-4 h-4 text-purple-400" />
              <span>2. Or Upload Your Own Image</span>
            </h3>

            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-700 hover:border-brandPrimary rounded-2xl cursor-pointer bg-slate-900/60 hover:bg-slate-900 transition-all text-center">
              <UploadCloud className="w-8 h-8 text-slate-400 mb-2" />
              <p className="text-xs font-semibold text-slate-200">Click to upload parking photo</p>
              <p className="text-[10px] text-slate-500 mt-1">Supports JPG, PNG, WEBP (Max 15MB)</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {selectedFile && (
              <div className="p-2.5 rounded-xl bg-slate-900 border border-teal-500/30 flex items-center justify-between text-xs">
                <span className="text-teal-300 font-semibold truncate max-w-[200px]">{selectedFile.name}</span>
                <span className="text-[10px] text-slate-400">{(selectedFile.size / 1024).toFixed(1)} KB</span>
              </div>
            )}
          </div>

          {/* Run Action Button */}
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-brandPrimary via-teal-400 to-emerald-400 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-glow-teal hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {analyzing ? (
              <>
                <div className="w-5 h-5 border-3 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Running Computer Vision Inference...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Run AI Parking Space Detection</span>
              </>
            )}
          </button>

        </div>

        {/* Right Column: Visualizer & Inference Telemetry (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Visualizer Stage */}
          <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-teal-400" />
                  <span>Computer Vision Output & Bounding Annotations</span>
                </h3>
                <p className="text-xs text-slate-400">Green = Available Slot • Red/Orange = Occupied Vehicle</p>
              </div>

              {result && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-brandAccent px-2.5 py-1 rounded-lg bg-slate-900 border border-teal-500/30">
                    {result.inference_time_ms} ms
                  </span>
                </div>
              )}
            </div>

            {/* Image Stage */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
              {analyzing ? (
                <div className="flex flex-col items-center justify-center p-8 space-y-3">
                  <div className="w-12 h-12 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin shadow-glow-teal" />
                  <p className="text-sm font-bold text-white">Analyzing Parking Lot Frame...</p>
                  <p className="text-xs text-slate-400">Computing bounding boxes on {devicePreference ? devicePreference.toUpperCase() : 'NVIDIA GPU / CPU'}...</p>
                </div>
              ) : result?.annotated_image_url ? (
                <img
                  src={result.annotated_image_url}
                  alt="AI Annotated Parking"
                  className="w-full h-full object-contain"
                />
              ) : previewUrl ? (
                <div className="relative w-full h-full">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-full object-contain opacity-70"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-xs font-semibold text-slate-200">
                      Ready to Analyze — Click "Run AI Parking Space Detection"
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center p-8 text-slate-500">
                  <ImageIcon className="w-12 h-12 mx-auto mb-2" />
                  <p className="text-xs">No image selected</p>
                </div>
              )}
            </div>

            {/* Real Result Telemetry Cards */}
            {result && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Spaces</p>
                  <p className="text-2xl font-black text-white mt-0.5">{result.total_spaces}</p>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center">
                  <p className="text-[10px] uppercase font-bold text-emerald-400">Available</p>
                  <p className="text-2xl font-black text-emerald-300 mt-0.5">{result.available_spaces}</p>
                </div>
                <div className="p-3 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-center">
                  <p className="text-[10px] uppercase font-bold text-rose-400">Occupied</p>
                  <p className="text-2xl font-black text-rose-300 mt-0.5">{result.occupied_spaces}</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Occupancy</p>
                  <p className="text-2xl font-black text-brandAccent mt-0.5">{result.occupancy_rate}%</p>
                </div>
              </div>
            )}

            {/* Hardware & Inference Verification Box */}
            {result && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-teal-500/20 text-brandAccent">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">{result.device_used}</p>
                    <p className="text-[11px] text-slate-400">
                      Confidence Score: <strong className="text-teal-300">{result.confidence}%</strong> • Model: <span className="font-mono text-slate-300">YOLOv8-Nano / PyTorch</span>
                    </p>
                  </div>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  result.is_cuda 
                    ? 'bg-teal-500/20 text-brandAccent border border-teal-500/40 shadow-glow-teal' 
                    : 'bg-slate-800 text-slate-300'
                }`}>
                  {result.is_cuda ? 'NVIDIA GPU Accelerated' : 'CPU Execution'}
                </span>
              </div>
            )}

          </div>

          {/* Detailed Detection Table */}
          {result?.detections && result.detections.length > 0 && (
            <div className="p-6 rounded-3xl bg-cardBg border border-slate-800 shadow-glow-card space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Individual Slot & Vehicle Detections ({result.detections.length})
              </h4>

              <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                {result.detections.map((det) => (
                  <div
                    key={det.id}
                    className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-slate-500 text-[10px]">#{det.id}</span>
                      <span className="font-bold text-white">{det.label}</span>
                      <span className="font-mono text-[10px] text-slate-400">
                        [{det.box.join(', ')}]
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 text-[11px]">{det.confidence}% conf</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        det.status === 'OCCUPIED'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {det.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
