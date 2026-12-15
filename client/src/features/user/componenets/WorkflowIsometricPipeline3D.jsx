import React, { useState, useEffect, useRef } from "react";
import {
  Layers,
  UploadCloud,
  Zap,
  FileText,
  CheckSquare,
  Database,
  ArrowRight,
  Maximize2,
  Minimize2,
  RotateCw,
  Sparkles,
  ShieldCheck,
  Cpu,
  Clock,
  Eye,
} from "lucide-react";

export default function WorkflowIsometricPipeline3D({ onNavigate, handlePortalRedirect }) {
  const [activeLayer, setActiveLayer] = useState(2); // default layer 3 (Dual-Key)
  const [isExploded, setIsExploded] = useState(false);
  const [viewAngle, setViewAngle] = useState("isometric"); // 'isometric', 'side', 'top'
  const [isRotating, setIsRotating] = useState(true);
  const [rotOffset, setRotOffset] = useState(0);

  const containerRef = useRef(null);

  const layers = [
    {
      id: 0,
      step: "01",
      name: "Optical Ingestion & Deskew",
      tag: "Intake Tier",
      icon: UploadCloud,
      color: "from-emerald-500 to-teal-600",
      accent: "#0e6b38",
      sla: "Instant (< 500ms)",
      accuracy: "99.98% OCR",
      throughput: "12,000 pages / hr",
      desc: "Multi-channel intake accepts TIFF, PDF, JPEG, and physical scans. Edge detection auto-deskews within 0.1° and cleans background noise before transmission.",
      specs: [
        "Automatic DPI normalization (300 DPI target)",
        "Contrast enhancement & bleed-through suppression",
        "Encrypted temporary buffer in volatile RAM",
      ],
    },
    {
      id: 1,
      step: "02",
      name: "Field Jumble & Anonymization",
      tag: "Privacy Tier",
      icon: Zap,
      color: "from-teal-500 to-emerald-600",
      accent: "#0d9488",
      sla: "Zero Leakage",
      accuracy: "100% Blind Slicing",
      throughput: "Sub-millisecond",
      desc: "Documents are sliced into isolated, disconnected micro-fields. Personally identifiable markers are decoupled so no operator ever sees an entire patient or subscriber record.",
      specs: [
        "Strict HIPAA & DPDP anonymization standard",
        "Deterministic cryptographic slicing tokens",
        "Zero cross-field visibility for operators",
      ],
    },
    {
      id: 2,
      step: "03",
      name: "Blind Dual-Key Entry Floor",
      tag: "Keystroke Tier",
      icon: FileText,
      color: "from-[#0e6b38] to-green-600",
      accent: "#0e6b38",
      sla: "< 2.5 Min / Form",
      accuracy: "Independent Entry",
      throughput: "24/7 Redundant Shifts",
      desc: "Two independent accredited operators in different geographic pods key the same record blind without seeing each other's inputs or identity.",
      specs: [
        "Millisecond keystroke velocity telemetry",
        "Anti-copy, anti-paste locked browser container",
        "Dynamic workload balancing across verified operators",
      ],
    },
    {
      id: 3,
      step: "04",
      name: "Supervisory Diff QA & Reconciliation",
      tag: "Verification Tier",
      icon: CheckSquare,
      color: "from-green-600 to-emerald-700",
      accent: "#16a34a",
      sla: "100% Verified",
      accuracy: "99.8% Defect-Free",
      throughput: "Automated Diff Match",
      desc: "System algorithmically compares both inputs character-by-character. Matches pass instantly; any 1-character discrepancy triggers senior supervisor resolution.",
      specs: [
        "Automated character-level diff highlighting",
        "Senior supervisor audit trail with dual-signoff",
        "Statistical random sample secondary QA (5%)",
      ],
    },
    {
      id: 4,
      step: "05",
      name: "Sovereign Vault Packing & Dispatch",
      tag: "Delivery Tier",
      icon: Database,
      color: "from-emerald-700 to-slate-900",
      accent: "#065f46",
      sla: "Real-Time Push",
      accuracy: "Cryptographic Hash",
      throughput: "API / SFTP / S3",
      desc: "Reconciled records are packed into structured JSON/CSV/XML, signed with AES-256 GCM checksums, pushed directly to your corporate ERP, and immediately erased from RAM.",
      specs: [
        "SHA-256 cryptographic verification checksum",
        "Automated push to enterprise ERP / CRM / S3",
        "Immediate zero-footprint memory scrubbing",
      ],
    },
  ];

  // Gentle auto-rotation
  useEffect(() => {
    if (!isRotating) return;
    const interval = setInterval(() => {
      setRotOffset((prev) => (prev + 0.15) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, [isRotating]);

  // Determine 3D transform based on viewAngle
  const getStageTransform = () => {
    const dynamicRot = isRotating ? Math.sin((rotOffset * Math.PI) / 180) * 8 : 0;
    if (viewAngle === "side") {
      return `rotateX(15deg) rotateY(${-25 + dynamicRot}deg) rotateZ(0deg)`;
    }
    if (viewAngle === "top") {
      return `rotateX(72deg) rotateY(0deg) rotateZ(${-15 + dynamicRot}deg)`;
    }
    // Default Isometric
    return `rotateX(54deg) rotateY(${dynamicRot}deg) rotateZ(${-28}deg)`;
  };

  const zSpacing = isExploded ? 95 : 62;
  const current = layers[activeLayer];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden border-y border-emerald-950/80">
      {/* Background Matrix & Subtle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold shadow-inner">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Interactive 3D Isometric Pipeline</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            5-Tier Exploded{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400">
              Architectural Stack
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Explore the multi-layered sovereign pipeline from intake to cryptographic delivery.
            Click any floating tier to inspect live SLA parameters and security bounds.
          </p>

          {/* Interactive Control Toolbar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsExploded(!isExploded)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                isExploded
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20"
                  : "bg-slate-800/90 text-slate-200 border-slate-700 hover:border-emerald-500/50"
              }`}
            >
              {isExploded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isExploded ? "Contract Stack" : "Explode 3D Stack"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsRotating(!isRotating)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                isRotating
                  ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/50"
                  : "bg-slate-800/90 text-slate-400 border-slate-700 hover:text-white"
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${isRotating ? "animate-spin" : ""}`} style={{ animationDuration: "8s" }} />
              <span>{isRotating ? "Auto-Orbit On" : "Auto-Orbit Paused"}</span>
            </button>

            <div className="hidden sm:flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700 text-xs">
              <button
                type="button"
                onClick={() => setViewAngle("isometric")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewAngle === "isometric" ? "bg-[#0e6b38] text-white shadow-xs" : "text-slate-400 hover:text-white"
                }`}
              >
                Isometric 3D
              </button>
              <button
                type="button"
                onClick={() => setViewAngle("side")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewAngle === "side" ? "bg-[#0e6b38] text-white shadow-xs" : "text-slate-400 hover:text-white"
                }`}
              >
                Profile Tilt
              </button>
              <button
                type="button"
                onClick={() => setViewAngle("top")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewAngle === "top" ? "bg-[#0e6b38] text-white shadow-xs" : "text-slate-400 hover:text-white"
                }`}
              >
                Top-Down
              </button>
            </div>
          </div>
        </div>

        {/* Main 3D Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: 3D Isometric Viewport */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[460px] sm:min-h-[520px] relative select-none">
            {/* Ambient Base Shadow */}
            <div className="absolute bottom-8 w-72 sm:w-88 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none transform -rotate-12" />

            {/* 3D Scene Container */}
            <div
              className="relative w-72 sm:w-96 h-96 transition-transform duration-700 ease-out"
              style={{
                perspective: "1300px",
                perspectiveOrigin: "50% 40%",
              }}
            >
              <div
                className="w-full h-full relative transition-transform duration-700 ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: getStageTransform(),
                }}
              >
                {/* 4 Corner Vertical Laser Guides */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div
                    className="absolute top-0 left-0 w-0.5 bg-gradient-to-t from-emerald-500/10 via-emerald-400/50 to-transparent"
                    style={{ height: `${4 * zSpacing + 120}px`, transform: "rotateX(-90deg) translateZ(0px)" }}
                  />
                  <div
                    className="absolute top-0 right-0 w-0.5 bg-gradient-to-t from-emerald-500/10 via-emerald-400/50 to-transparent"
                    style={{ height: `${4 * zSpacing + 120}px`, transform: "rotateX(-90deg) translateZ(0px)" }}
                  />
                  <div
                    className="absolute bottom-0 left-0 w-0.5 bg-gradient-to-t from-emerald-500/10 via-emerald-400/50 to-transparent"
                    style={{ height: `${4 * zSpacing + 120}px`, transform: "rotateX(-90deg) translateZ(0px)" }}
                  />
                  <div
                    className="absolute bottom-0 right-0 w-0.5 bg-gradient-to-t from-emerald-500/10 via-emerald-400/50 to-transparent"
                    style={{ height: `${4 * zSpacing + 120}px`, transform: "rotateX(-90deg) translateZ(0px)" }}
                  />
                </div>

                {/* 5 Stacked Isometric Glass Layers */}
                {layers.map((layer, idx) => {
                  const Icon = layer.icon;
                  const isActive = activeLayer === idx;
                  const zElevation = idx * zSpacing;

                  return (
                    <div
                      key={layer.id}
                      onClick={() => setActiveLayer(idx)}
                      className={`absolute inset-0 rounded-3xl p-5 sm:p-6 transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? "bg-slate-800/95 border-2 border-emerald-400 shadow-[0_0_35px_rgba(16,185,129,0.35)]"
                          : "bg-slate-900/85 hover:bg-slate-800/90 border border-slate-700/80 hover:border-emerald-500/50"
                      }`}
                      style={{
                        transform: `translateZ(${zElevation}px)`,
                        transformStyle: "preserve-3d",
                        backdropFilter: "blur(12px)",
                      }}
                    >
                      {/* Top Header of Layer */}
                      <div className="flex items-center justify-between pointer-events-none">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                              isActive
                                ? "bg-[#0e6b38] text-white shadow-md shadow-emerald-500/30"
                                : "bg-slate-800 text-slate-300"
                            }`}
                          >
                            <Icon className="w-5 h-5 stroke-[2.2]" />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                              TIER {layer.step}
                            </span>
                            <h4 className="text-sm font-extrabold text-white leading-tight">
                              {layer.name}
                            </h4>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border transition-all ${
                            isActive
                              ? "bg-emerald-500/20 text-emerald-300 border-emerald-400"
                              : "bg-slate-800 text-slate-400 border-slate-700"
                          }`}
                        >
                          {layer.tag}
                        </span>
                      </div>

                      {/* Middle Circuit Graphic inside Slab */}
                      <div className="my-2 py-2 px-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400 pointer-events-none">
                        <span className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isActive ? "bg-emerald-400 animate-ping" : "bg-slate-600"
                            }`}
                          />
                          {layer.throughput}
                        </span>
                        <span className="text-emerald-400 font-bold">{layer.accuracy}</span>
                      </div>

                      {/* Slab Base Indicator */}
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pointer-events-none">
                        <span>Latency: {layer.sla}</span>
                        <span className="text-emerald-400 font-semibold">
                          {isActive ? "ACTIVE INSPECTOR" : "CLICK TO EXPAND"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Tier Selector Pills below 3D */}
            <div className="mt-8 flex flex-wrap gap-2 justify-center z-10">
              {layers.map((l, i) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActiveLayer(i)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeLayer === i
                      ? "bg-[#0e6b38] text-white shadow-md shadow-emerald-500/20 scale-105"
                      : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                  }`}
                >
                  {l.step}. {l.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Layer Deep-Dive Inspector Panel */}
          <div className="lg:col-span-5 text-left">
            <div className="bg-slate-950/90 rounded-3xl p-6 sm:p-8 border border-emerald-500/40 shadow-2xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Inspector Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#07361a] via-[#0e6b38] to-emerald-400 p-0.5 shadow-lg flex items-center justify-center">
                    <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                      {React.createElement(current.icon, {
                        className: "w-6 h-6 text-emerald-400 stroke-[2]",
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                      STAGE {current.step} INSPECTION
                    </div>
                    <h3 className="text-xl font-black text-white">
                      {current.name}
                    </h3>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                  {current.tag}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                {current.desc}
              </p>

              {/* Live Metric Badges */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase">Throughput Rate</div>
                  <div className="text-sm font-bold text-white">{current.throughput}</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase">SLA &amp; Accuracy</div>
                  <div className="text-sm font-bold text-emerald-400">{current.accuracy}</div>
                </div>
              </div>

              {/* Specification Checklist */}
              <div className="space-y-2.5 pt-1">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Cryptographic &amp; Operational Controls
                </div>
                {current.specs.map((sp, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-200 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{sp}</span>
                  </div>
                ))}
              </div>

              {/* CTA row */}
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handlePortalRedirect}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>Launch Tier Console</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate("/register")}
                  className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition-all cursor-pointer"
                >
                  Request Sample Batch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
