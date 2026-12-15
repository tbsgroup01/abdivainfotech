import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Zap,
  Cpu,
  Lock,
  ShieldCheck,
  Activity,
  Terminal,
  RotateCw,
  Sliders,
  CheckCircle2,
  ArrowRight,
  Server,
  Layers,
} from "lucide-react";

export default function Features3DGyroscopeCore({ handlePortalRedirect }) {
  const [activeFeature, setActiveFeature] = useState(0);
  const [rotX, setRotX] = useState(20);
  const [rotY, setRotY] = useState(35);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isSpinning, setIsSpinning] = useState(true);
  const [simulatedMetric, setSimulatedMetric] = useState({
    latency: "14ms",
    keystrokes: "14,820 / min",
    integrity: "100.00%",
    status: "OPTIMAL",
  });

  const features = [
    {
      id: 0,
      title: "Sub-50ms Keystroke Engine",
      category: "Performance Tier",
      icon: Zap,
      metric: "14ms Latency",
      stat: "Zero Client Lag",
      desc: "Our web-native data entry engine operates with ultra-lean DOM updates and WebSocket streaming, guaranteeing sub-50ms input latency even on low-bandwidth tier-2 regional connections.",
      tech: [
        "Lightweight headless keying virtualizer",
        "Buffered offline sync with millisecond timestamping",
        "Deterministic local verification heuristics",
      ],
      axis: "X-Axis Outer Gimbal",
    },
    {
      id: 1,
      title: "Blind Dual-Key Reconciler",
      category: "Accuracy Tier",
      icon: Cpu,
      metric: "99.8% SLA",
      stat: "Zero Human Bias",
      desc: "Data fields are duplicated and assigned to two physically and logically separated operators. An automated diff engine matches inputs character-by-character in sub-milliseconds.",
      tech: [
        "Automated optical field cropping per operator",
        "Zero cross-session data leakage",
        "Automatic supervisor escalation for discrepancies",
      ],
      axis: "Y-Axis Middle Gimbal",
    },
    {
      id: 2,
      title: "Volatile Memory Sandbox",
      category: "Security Tier",
      icon: Lock,
      metric: "0 Local Writes",
      stat: "RAM Only Buffer",
      desc: "Operator workstations operate strictly within memory-only browser sandboxes. Sensitive client TIFF/PDF documents are rendered in volatile RAM and cryptographically scrubbed upon exit.",
      tech: [
        "Prevented right-click, copy, paste, and screen dump",
        "Encrypted ephemeral WebSocket data pipes",
        "Immediate heap garbage collection upon record submission",
      ],
      axis: "Z-Axis Inner Ring",
    },
    {
      id: 3,
      title: "Optical Deskew & Noise Filter",
      category: "Ingestion Tier",
      icon: Layers,
      metric: "0.1° Precision",
      stat: "Auto Clean",
      desc: "Industrial machine vision algorithms normalize DPI, straighten tilted mobile phone snaps, and strip background bleed-through from carbon-backed documents.",
      tech: [
        "Otsu thresholding and dynamic binarization",
        "Automated skew correction up to ±45 degrees",
        "Adaptive contrast restoration for faint ink",
      ],
      axis: "Equatorial Radar Ring",
    },
    {
      id: 4,
      title: "Millisecond Audit Telemetry",
      category: "Governance Tier",
      icon: Activity,
      metric: "100% Auditable",
      stat: "Immutable Logs",
      desc: "Every single keystroke, correction, pause, and supervisor override is stamped with microsecond NTP synchronization, generating a tamper-proof forensic trail.",
      tech: [
        "Cryptographically signed session hash chains",
        "Real-time operator fatigue and pace telemetry",
        "SOC-2 compliant institutional export logs",
      ],
      axis: "Core Gyroscope Hub",
    },
  ];

  // Auto-spin gyroscope rings
  useEffect(() => {
    if (!isSpinning) return;
    const interval = setInterval(() => {
      setRotY((prev) => (prev + 0.4) % 360);
    }, 35);
    return () => clearInterval(interval);
  }, [isSpinning]);

  // Drag handlers for 3D Camera
  const handleMouseDown = (e) => {
    setIsSpinning(false);
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    setRotY((prev) => prev + deltaX * 0.5);
    setRotX((prev) => Math.max(-65, Math.min(65, prev - deltaY * 0.5)));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const triggerSimulation = (type) => {
    if (type === "stress") {
      setSimulatedMetric({
        latency: "19ms",
        keystrokes: "22,400 / min",
        integrity: "99.99%",
        status: "PEAK LOAD (STABLE)",
      });
    } else if (type === "scrub") {
      setSimulatedMetric({
        latency: "12ms",
        keystrokes: "0 (SCRUBBED)",
        integrity: "100.00%",
        status: "RAM FLUSHED · 0 BYTES REMAINING",
      });
    } else {
      setSimulatedMetric({
        latency: "14ms",
        keystrokes: "14,820 / min",
        integrity: "100.00%",
        status: "OPTIMAL",
      });
    }
  };

  const current = features[activeFeature];

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="py-20 bg-slate-950 text-white relative overflow-hidden border-y border-emerald-950/80 select-none"
    >
      {/* Background Neon Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#052e16_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold shadow-inner">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Multi-Axis 3D Cybernetic Core</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Proprietary 3D{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400">
              Operations Engine
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Interact with our 3D concentric gyroscope engine. Click and drag to inspect the multi-axis
            fail-safe mechanisms that power our zero-defect operational architecture.
          </p>

          {/* Feature Selector Tabs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {features.map((f, idx) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFeature(idx)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  activeFeature === idx
                    ? "bg-[#0e6b38] text-white border-emerald-400 shadow-md shadow-emerald-500/30 scale-105"
                    : "bg-slate-900/90 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                }`}
              >
                {f.title.split(" ")[0]} {f.title.split(" ")[1]}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setIsSpinning(!isSpinning)}
              className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                isSpinning
                  ? "bg-emerald-950 text-emerald-300 border-emerald-500/50"
                  : "bg-slate-900 text-slate-400 border-slate-800"
              }`}
              title={isSpinning ? "Pause Gyroscope Spin" : "Resume Gyroscope Spin"}
            >
              <RotateCw className={`w-4 h-4 ${isSpinning ? "animate-spin" : ""}`} style={{ animationDuration: "6s" }} />
            </button>
          </div>
        </div>

        {/* 3D Gyroscope Viewport & Deep-Dive HUD Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: 3D Gyroscope Scene */}
          <div
            className="lg:col-span-6 flex flex-col items-center justify-center min-h-[440px] sm:min-h-[500px] relative cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
          >
            {/* Ambient Base Glow */}
            <div className="absolute w-72 sm:w-88 h-72 sm:h-88 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* 3D Gyroscope Container */}
            <div
              className="relative w-64 sm:w-80 h-64 sm:h-80"
              style={{
                perspective: "1200px",
                perspectiveOrigin: "50% 50%",
              }}
            >
              <div
                className="w-full h-full relative transition-transform ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                  transitionDuration: isDragging ? "0ms" : "400ms",
                }}
              >
                {/* Ring 1: Outer Gimbal (Emerald) */}
                <div
                  className="absolute inset-0 rounded-full border-4 border-emerald-400/80 shadow-[0_0_30px_rgba(16,185,129,0.3)] flex items-center justify-center pointer-events-none"
                  style={{
                    transform: `rotateX(${rotY * 0.8}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className="absolute top-0 w-3 h-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400" />
                  <div className="absolute bottom-0 w-3 h-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400" />
                </div>

                {/* Ring 2: Middle Gimbal (Teal) */}
                <div
                  className="absolute inset-6 rounded-full border-4 border-teal-400/70 shadow-[0_0_25px_rgba(20,184,166,0.3)] flex items-center justify-center pointer-events-none"
                  style={{
                    transform: `rotateY(${rotY * 1.2}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className="absolute left-0 w-2.5 h-2.5 rounded-full bg-teal-300 shadow-md shadow-teal-300" />
                  <div className="absolute right-0 w-2.5 h-2.5 rounded-full bg-teal-300 shadow-md shadow-teal-300" />
                </div>

                {/* Ring 3: Inner High-Speed Ring (Green) */}
                <div
                  className="absolute inset-12 rounded-full border-3 border-dashed border-emerald-300/80 shadow-[0_0_20px_rgba(110,231,183,0.3)] flex items-center justify-center pointer-events-none"
                  style={{
                    transform: `rotateZ(${rotY * 1.8}deg) rotateX(45deg)`,
                    transformStyle: "preserve-3d",
                  }}
                />

                {/* Ring 4: Equatorial Cross Radar Plane */}
                <div
                  className="absolute inset-16 rounded-full border border-slate-500/40 pointer-events-none"
                  style={{ transform: "rotateX(90deg)" }}
                />

                {/* Center Core: Glowing Quantum Hex Core */}
                <div
                  className="absolute inset-0 m-auto w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#07361a] via-[#0e6b38] to-emerald-400 p-0.5 shadow-[0_0_40px_rgba(16,185,129,0.7)] flex items-center justify-center animate-pulse"
                  style={{
                    transform: `rotateY(${-rotY * 2}deg) rotateZ(45deg)`,
                  }}
                >
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex flex-col items-center justify-center">
                    <Cpu className="w-8 h-8 text-emerald-400" />
                    <span className="text-[8px] font-mono font-bold text-emerald-300">CORE v4</span>
                  </div>
                </div>

                {/* Orbiting Satellite Node 1 */}
                <div
                  className="absolute w-4 h-4 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400 pointer-events-none"
                  style={{
                    transform: `rotateY(${rotY * 1.5}deg) translateZ(140px)`,
                  }}
                />

                {/* Orbiting Satellite Node 2 */}
                <div
                  className="absolute w-3.5 h-3.5 rounded-full bg-teal-300 shadow-lg shadow-teal-300 pointer-events-none"
                  style={{
                    transform: `rotateX(${rotY * 1.5}deg) translateY(-140px)`,
                  }}
                />
              </div>
            </div>

            <div className="mt-8 text-xs text-slate-500 font-medium flex items-center gap-2">
              <RotateCw className="w-3.5 h-3.5 text-emerald-400" />
              <span>Drag anywhere to pitch &amp; roll the 3D Gyroscope</span>
            </div>
          </div>

          {/* Right Column: Interactive Telemetry HUD */}
          <div className="lg:col-span-6 text-left">
            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-emerald-500/40 shadow-2xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* HUD Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0e6b38] text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    {React.createElement(current.icon, { className: "w-6 h-6 stroke-[2.2]" })}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                      {current.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                  {current.axis}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {current.desc}
              </p>

              {/* Live Simulated Telemetry Display */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-slate-400 border-b border-slate-800/80 pb-2">
                  <span className="flex items-center gap-2 text-white font-bold">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    LIVE ENGINE TELEMETRY
                  </span>
                  <span className="text-emerald-400 font-bold">{simulatedMetric.status}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-left pt-1">
                  <div>
                    <span className="text-[10px] text-slate-500">I/O LATENCY</span>
                    <div className="text-sm font-bold text-white mt-0.5">{simulatedMetric.latency}</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500">THROUGHPUT</span>
                    <div className="text-sm font-bold text-emerald-400 mt-0.5">{simulatedMetric.keystrokes}</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500">INTEGRITY</span>
                    <div className="text-sm font-bold text-white mt-0.5">{simulatedMetric.integrity}</div>
                  </div>
                </div>

                {/* Telemetry Action Buttons */}
                <div className="pt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => triggerSimulation("default")}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] text-slate-300 border border-slate-700 transition-all cursor-pointer"
                  >
                    Nominal
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerSimulation("stress")}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] text-amber-300 border border-amber-500/30 transition-all cursor-pointer"
                  >
                    Simulate Peak Load
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerSimulation("scrub")}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] text-emerald-300 border border-emerald-500/30 transition-all cursor-pointer"
                  >
                    Flush RAM Sandbox
                  </button>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Engine Safeguards
                </div>
                {current.tech.map((t, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-200 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>

              {/* CTA button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handlePortalRedirect}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>Launch Operator Production Console</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
