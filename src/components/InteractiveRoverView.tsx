import React, { useState } from 'react';
import { Camera, Scan, ShieldCheck, Cpu, RefreshCw, BarChart2 } from 'lucide-react';
import { sound } from '../utils/sound';

export const InteractiveRoverView: React.FC = () => {
  const [activeSample, setActiveSample] = useState(0);
  const [showMatrix, setShowMatrix] = useState(false);

  const samples = [
    {
      name: 'Tomato Foliage (Sample #084)',
      detections: [
        { label: 'EARLY_BLIGHT', conf: 0.942, color: 'text-amber-400 border-amber-400 bg-amber-500/10', x: 22, y: 28, w: 32, h: 36 },
        { label: 'HEALTHY_CANOPY', conf: 0.981, color: 'text-emerald-400 border-emerald-400 bg-emerald-500/10', x: 60, y: 18, w: 28, h: 42 },
      ],
      healthScore: '68% Foliar Integrity',
      leafTone: 'rgb(34, 197, 94)',
    },
    {
      name: 'Potato Canopy (Sample #119)',
      detections: [
        { label: 'LATE_BLIGHT_LESION', conf: 0.915, color: 'text-rose-400 border-rose-400 bg-rose-500/10', x: 35, y: 32, w: 38, h: 44 },
        { label: 'CHLOROSIS_SUSPECT', conf: 0.887, color: 'text-amber-400 border-amber-400 bg-amber-500/10', x: 12, y: 55, w: 24, h: 28 },
      ],
      healthScore: '45% Foliar Integrity (Alert)',
      leafTone: 'rgb(22, 163, 74)',
    },
    {
      name: 'Bell Pepper (Sample #204)',
      detections: [
        { label: 'HEALTHY_LEAF', conf: 0.989, color: 'text-emerald-400 border-emerald-400 bg-emerald-500/10', x: 18, y: 22, w: 45, h: 52 },
        { label: 'HEALTHY_STEM', conf: 0.976, color: 'text-cyan-400 border-cyan-400 bg-cyan-500/10', x: 68, y: 40, w: 22, h: 35 },
      ],
      healthScore: '96% Foliar Integrity (Optimal)',
      leafTone: 'rgb(16, 185, 129)',
    },
  ];

  const current = samples[activeSample];

  const nextSample = () => {
    sound.playClick();
    setActiveSample((prev) => (prev + 1) % samples.length);
  };

  return (
    <div className="bg-dark-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 backdrop-blur-md">
      {/* HUD Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
            OPTICAL FEED // YOLOv8n INFERENCE
          </span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            EDGE RPi 5
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
          <div>
            Latency: <span className="text-emerald-400 font-bold">18.4 ms</span>
          </div>
          <div>
            FPS: <span className="text-white font-bold">32.6</span>
          </div>
          <div>
            Resolution: <span className="text-cyan-400">640×640</span>
          </div>
        </div>
      </div>

      {/* Main View Area */}
      {!showMatrix ? (
        <div className="relative aspect-[16/9] w-full bg-dark-950 rounded-lg overflow-hidden border border-slate-800 select-none">
          {/* Simulated Optical Leaf Background */}
          <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 600 340">
            <defs>
              <radialGradient id="leafGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1e3a1e" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0a140d" stopOpacity="0.9" />
              </radialGradient>
              <linearGradient id="gridLine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#leafGrad)" />
            {/* Organic Leaf Silhouettes */}
            <path
              d="M100 280 C150 120, 320 80, 480 180 C360 260, 220 310, 100 280 Z"
              fill={current.leafTone}
              fillOpacity="0.35"
              stroke="#22c55e"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M150 240 C240 180, 340 160, 440 210"
              fill="none"
              stroke="#4ade80"
              strokeWidth="1.5"
              strokeOpacity="0.4"
            />
            {/* Target Reticle Crosshair */}
            <circle cx="300" cy="170" r="45" fill="none" stroke="#00f2fe" strokeWidth="1" strokeDasharray="6 4" strokeOpacity="0.5" />
            <line x1="300" y1="115" x2="300" y2="225" stroke="#00f2fe" strokeWidth="0.8" strokeOpacity="0.4" />
            <line x1="245" y1="170" x2="355" y2="170" stroke="#00f2fe" strokeWidth="0.8" strokeOpacity="0.4" />
          </svg>

          {/* YOLO Detection Bounding Boxes */}
          {current.detections.map((det, idx) => (
            <div
              key={idx}
              className={`absolute border-2 rounded ${det.color} transition-all duration-300 pointer-events-none flex flex-col justify-between p-1`}
              style={{
                left: `${det.x}%`,
                top: `${det.y}%`,
                width: `${det.w}%`,
                height: `${det.h}%`,
              }}
            >
              <div className="flex items-center justify-between font-mono text-[9px] px-1 py-0.5 rounded bg-dark-950/90 border border-current">
                <span className="font-bold tracking-wider">{det.label}</span>
                <span className="font-mono">{(det.conf * 100).toFixed(1)}%</span>
              </div>
              <div className="font-mono text-[8px] text-right opacity-70">
                IoU: 0.88
              </div>
            </div>
          ))}

          {/* Optical Scanner Scanline Bar */}
          <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scanline opacity-75 pointer-events-none" />

          {/* Bottom Feed Overlay Stats */}
          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-slate-300 bg-dark-900/80 px-3 py-1.5 rounded backdrop-blur-sm border border-slate-800">
            <div className="flex items-center gap-2">
              <Scan className="w-3.5 h-3.5 text-cyan-400" />
              <span>FRAME: {current.name}</span>
            </div>
            <div className="text-cyan-300 font-semibold">{current.healthScore}</div>
          </div>
        </div>
      ) : (
        /* Confusion Matrix & Evaluation Breakdown */
        <div className="bg-dark-950 p-4 rounded-lg border border-slate-800 font-mono text-xs text-slate-300">
          <div className="font-bold text-cyan-400 mb-3 flex items-center gap-2">
            <BarChart2 className="w-4 h-4" />
            VALIDATION METRICS // YOLOv8n (50 EPOCHS)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            <div className="p-2.5 rounded bg-dark-900 border border-slate-800">
              <div className="text-[10px] text-slate-400">mAP@0.5</div>
              <div className="text-base font-bold text-emerald-400">92.4%</div>
            </div>
            <div className="p-2.5 rounded bg-dark-900 border border-slate-800">
              <div className="text-[10px] text-slate-400">Precision (P)</div>
              <div className="text-base font-bold text-cyan-400">90.8%</div>
            </div>
            <div className="p-2.5 rounded bg-dark-900 border border-slate-800">
              <div className="text-[10px] text-slate-400">Recall (R)</div>
              <div className="text-base font-bold text-blue-400">88.6%</div>
            </div>
            <div className="p-2.5 rounded bg-dark-900 border border-slate-800">
              <div className="text-[10px] text-slate-400">F1-Score</div>
              <div className="text-base font-bold text-violet-400">0.897</div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 space-y-1 bg-dark-900/60 p-2.5 rounded border border-slate-800">
            <div>• Training Dataset: Multi-class foliar pathology callsets</div>
            <div>• Augmentation: HSV color jitter, random rotations, synthetic shadows</div>
            <div>• Quantization: FP16 ONNX pipeline for Raspberry Pi 5 / NPU targets</div>
          </div>
        </div>
      )}

      {/* Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-3 pt-3 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={nextSample}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            CYCLE SAMPLE FRAME
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setShowMatrix(!showMatrix);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-dark-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 transition-all"
          >
            <BarChart2 className="w-3.5 h-3.5 text-violet-400" />
            {showMatrix ? 'SHOW LIVE DETECTIONS' : 'VIEW MODEL METRICS'}
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>RPi5 SoC: <strong className="text-white">43.8°C</strong></span>
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 ml-2" />
          <span>STATUS: <strong className="text-emerald-400">STREAMING</strong></span>
        </div>
      </div>
    </div>
  );
};
