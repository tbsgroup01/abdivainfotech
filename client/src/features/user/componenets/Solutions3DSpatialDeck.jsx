import React, { useState, useRef } from "react";
import {
  FileSpreadsheet,
  ScanLine,
  Headphones,
  Database,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  TrendingUp,
  Sliders,
  DollarSign,
  Users,
} from "lucide-react";

export default function Solutions3DSpatialDeck({ handlePortalRedirect }) {
  const [activeCard, setActiveCard] = useState(0);
  const [layoutMode, setLayoutMode] = useState("spatial-fan"); // 'spatial-fan', 'grid', 'stack'
  const [calcVolume, setCalcVolume] = useState(5000); // 5,000 records/day
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const containerRef = useRef(null);

  const solutions = [
    {
      id: 0,
      title: "Data Entry & Validation",
      subtitle: "Alphanumeric, Tabular & Clinical Keying",
      icon: FileSpreadsheet,
      badge: "Core Service",
      sla: "< 2 Hrs Turnaround",
      accuracy: "99.8% Guaranteed",
      throughput: "Up to 50K fields / hr",
      minTeam: "3 Dedicated Operators",
      desc: "High-speed structured keying with dual-operator supervisory reconciliation. Ideal for medical billing, claims, ledger digitization, and unstructured receipt processing.",
      features: [
        "Double-blind character-level diff checks",
        "Automated optical field cropping",
        "Encrypted volatile RAM keystroke buffers",
      ],
      color: "from-emerald-500 to-teal-700",
      accent: "#0e6b38",
    },
    {
      id: 1,
      title: "Form & KYC Processing",
      subtitle: "Multi-Tier Identity & Subscriber Verification",
      icon: Layers,
      badge: "High Volume",
      sla: "< 4 Hrs SLA",
      accuracy: "99.9% Compliance",
      throughput: "25K forms / day",
      minTeam: "5 Verified Operators",
      desc: "End-to-end processing of subscriber applications, telecom CAF, insurance KYC, and loan onboarding with rigorous 21-point checklist verification.",
      features: [
        "21-point optical verification checklist",
        "Aadhaar / ID signature crop & alignment",
        "Anti-fraud duplicate pattern detection",
      ],
      color: "from-teal-500 to-emerald-700",
      accent: "#0d9488",
    },
    {
      id: 2,
      title: "Document Scanning & OCR",
      subtitle: "Physical Archive Digitization & Indexing",
      icon: ScanLine,
      badge: "Institutional",
      sla: "Next-Day Delivery",
      accuracy: "300-600 DPI Master",
      throughput: "10K pages / shift",
      minTeam: "2 Scanning Specialists",
      desc: "Transform legacy paper archives into searchable, searchable PDF/A with automated deskewing, margin bleed removal, and full-text metadata indexing.",
      features: [
        "Industrial flatbed & high-speed sheetfed intake",
        "Automated contrast & bleed-through suppression",
        "Hierarchical metadata tagging & JSON export",
      ],
      color: "from-[#0e6b38] to-slate-900",
      accent: "#0e6b38",
    },
    {
      id: 3,
      title: "Back Office Operations",
      subtitle: "Order Reconciliation & Exception Resolving",
      icon: Database,
      badge: "24/7 Continuity",
      sla: "Live Shift Coverage",
      accuracy: "Zero Unresolved Queue",
      throughput: "Continuous Queue",
      minTeam: "4 Support Operators",
      desc: "Continuous back-office operations to manage workflow queues, reconcile missing ERP data points, audit invoices, and resolve operational exceptions.",
      features: [
        "Direct integration with SAP, Salesforce & custom ERPs",
        "Tier-2 supervisor escalation for discrepancies",
        "Daily SLA scorecard and volume telemetry",
      ],
      color: "from-green-600 to-teal-900",
      accent: "#16a34a",
    },
    {
      id: 4,
      title: "Dedicated BPO Workforce",
      subtitle: "Managed Pods with Dedicated Infrastructure",
      icon: Headphones,
      badge: "Enterprise",
      sla: "Dedicated Account Lead",
      accuracy: "Contractual SLA",
      throughput: "Scalable up to 200+ seats",
      minTeam: "Custom Pod Size",
      desc: "Full turnkey operations pods equipped with certified workstations, biometric security pods, dual power backups, and dedicated team leads.",
      features: [
        "Custom operator training on proprietary client tools",
        "Isolated physical and network perimeter",
        "Weekly executive governance & throughput reports",
      ],
      color: "from-emerald-400 to-[#0e6b38]",
      accent: "#059669",
    },
  ];

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const current = solutions[activeCard];

  // Calculate estimated SLA turnaround and required team based on volume
  const estOperators = Math.max(2, Math.ceil(calcVolume / 1500));
  const estHours = Math.max(1, Math.round(12 / (estOperators / 2)));

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-20 bg-slate-900 text-white relative overflow-hidden border-y border-emerald-950/80"
    >
      {/* Decorative Orbs */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12)_0,transparent_60%)] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold shadow-inner">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Interactive 3D Spatial Deck</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Spatial 3D{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400">
              Solutions Portfolio
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Hover over and tilt our 3D spatial card cascade to explore enterprise operational streams.
            Select any solution card to configure real-time capacity and turnaround times.
          </p>

          {/* View Modes */}
          <div className="pt-2 flex justify-center items-center gap-2">
            <button
              type="button"
              onClick={() => setLayoutMode("spatial-fan")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                layoutMode === "spatial-fan"
                  ? "bg-[#0e6b38] text-white border-emerald-400 shadow-md shadow-emerald-500/20"
                  : "bg-slate-800 text-slate-400 border-slate-700 hover:text-white"
              }`}
            >
              3D Spatial Fan
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("grid")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                layoutMode === "grid"
                  ? "bg-[#0e6b38] text-white border-emerald-400 shadow-md shadow-emerald-500/20"
                  : "bg-slate-800 text-slate-400 border-slate-700 hover:text-white"
              }`}
            >
              3D Perspective Grid
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("stack")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                layoutMode === "stack"
                  ? "bg-[#0e6b38] text-white border-emerald-400 shadow-md shadow-emerald-500/20"
                  : "bg-slate-800 text-slate-400 border-slate-700 hover:text-white"
              }`}
            >
              3D Deep Stack
            </button>
          </div>
        </div>

        {/* 3D Spatial Field */}
        <div
          className="relative min-h-[460px] sm:min-h-[500px] flex items-center justify-center"
          style={{
            perspective: "1400px",
            perspectiveOrigin: "50% 50%",
          }}
        >
          {/* Spatial Cards Container with Dynamic Mouse Parallax */}
          <div
            className="w-full max-w-5xl relative flex items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${-mousePos.y * 18}deg) rotateY(${mousePos.x * 24}deg)`,
            }}
          >
            {solutions.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeCard === idx;
              const offset = idx - 2; // -2, -1, 0, 1, 2

              // Dynamic transform depending on layoutMode
              let cardTransform = "";
              if (layoutMode === "spatial-fan") {
                const rotZ = offset * 6;
                const rotY = offset * 14;
                const transX = offset * 165;
                const transZ = isActive ? 80 : -Math.abs(offset) * 45;
                cardTransform = `translateX(${transX}px) translateZ(${transZ}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;
              } else if (layoutMode === "grid") {
                const row = Math.floor(idx / 3);
                const col = (idx % 3) - 1;
                cardTransform = `translateX(${col * 220}px) translateY(${row * 140 - 70}px) translateZ(${
                  isActive ? 90 : 0
                }px) rotateX(15deg)`;
              } else {
                // 'stack'
                const zDist = (solutions.length - idx) * 35;
                const yShift = idx * 15;
                cardTransform = `translateY(${yShift}px) translateZ(${isActive ? 120 : -zDist}px) rotateX(12deg)`;
              }

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveCard(idx)}
                  className={`w-64 sm:w-72 rounded-3xl p-5 sm:p-6 transition-all duration-500 cursor-pointer select-none text-left flex flex-col justify-between absolute shadow-2xl backdrop-blur-xl ${
                    isActive
                      ? "bg-slate-900/95 border-2 border-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.35)] z-30"
                      : "bg-slate-950/85 hover:bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 z-10"
                  }`}
                  style={{
                    transform: cardTransform,
                    transformStyle: "preserve-3d",
                    height: "360px",
                  }}
                >
                  {/* Card Header */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                          isActive
                            ? "bg-[#0e6b38] text-white shadow-lg shadow-emerald-500/30"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        <Icon className="w-6 h-6 stroke-[2]" />
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                          isActive
                            ? "bg-emerald-950 text-emerald-300 border-emerald-400"
                            : "bg-slate-900 text-slate-400 border-slate-800"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white leading-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Metrics Badge */}
                  <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1 font-mono text-xs">
                    <div className="flex justify-between text-slate-400 text-[11px]">
                      <span>Turnaround:</span>
                      <span className="text-white font-bold">{item.sla}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 text-[11px]">
                      <span>Accuracy:</span>
                      <span className="text-emerald-400 font-bold">{item.accuracy}</span>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-800/80">
                    <span className="text-emerald-400 font-bold text-[11px]">
                      {isActive ? "SELECTED TIER" : "CLICK TO EXPAND"}
                    </span>
                    <span className="text-slate-500 font-mono text-[10px]">
                      0{idx + 1} / 05
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Solution Deep-Dive with Live Capacity Simulator */}
        <div className="max-w-4xl mx-auto bg-slate-950/95 rounded-3xl p-6 sm:p-8 border border-emerald-500/40 shadow-2xl relative overflow-hidden space-y-6 text-left">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#0e6b38] text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
                {React.createElement(current.icon, { className: "w-7 h-7 stroke-[2.2]" })}
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                  ACTIVE STREAM CONFIGURATION
                </span>
                <h3 className="text-2xl font-black text-white">{current.title}</h3>
                <p className="text-xs text-slate-400">{current.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePortalRedirect}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <span>Deploy This Stream</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            {current.desc}
          </p>

          {/* Interactive Volume & Capacity Simulator */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Live Volume &amp; Pod Capacity Simulator
                </span>
              </div>
              <span className="font-mono text-sm font-black text-emerald-400">
                {calcVolume.toLocaleString()} Records / Day
              </span>
            </div>

            {/* Range Slider */}
            <input
              type="range"
              min="1000"
              max="50000"
              step="1000"
              value={calcVolume}
              onChange={(e) => setCalcVolume(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-950 rounded-lg"
            />

            {/* Calculated Output Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-1">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-slate-400">Estimated Turnaround</div>
                <div className="text-base font-bold text-white mt-0.5">&lt; {estHours} Hours</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-slate-400">Dedicated Operators</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{estOperators} Specialists</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-slate-400">QA Supervisors</div>
                <div className="text-base font-bold text-white mt-0.5">{Math.max(1, Math.floor(estOperators / 4))} Lead</div>
              </div>
            </div>
          </div>

          {/* Stream Checklist */}
          <div className="space-y-2 pt-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Enforced SLA &amp; Quality Parameters
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {current.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs text-slate-200 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
