import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Calendar,
  Building,
  Users,
  Award,
  Globe,
  Shield,
  ArrowRight,
  Rotate3d,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export default function About3DInteractivePrism() {
  const [activeFace, setActiveFace] = useState(0); // 0: 2014, 1: 2017, 2: 2020, 3: 2023, 4: 2026
  const [rotX, setRotX] = useState(-15);
  const [rotY, setRotY] = useState(25);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);

  const milestones = [
    {
      year: "2014",
      face: 0,
      title: "Genesis & Inception",
      subtitle: "New Delhi Operations Center",
      rotation: { x: 0, y: 0 },
      metric: "12 Workstations",
      stat: "100K Records / mo",
      desc: "Abdiva Infotech was founded with a strict ethos: eliminate human error in high-volume enterprise data entry through strict dual-operator supervisory verification.",
      achievements: [
        "First multi-year enterprise telecom data contract",
        "Zero-defect audit compliance from day one",
        "Proprietary double-key manual validation methodology",
      ],
      color: "from-emerald-500 to-teal-700",
    },
    {
      year: "2017",
      face: 1,
      title: "Telecom & Regional Scale",
      subtitle: "Tier-1 Carrier Expansion",
      rotation: { x: 0, y: -90 },
      metric: "120+ Seats",
      stat: "1.2M Records / mo",
      desc: "Rapid scaling across major national telecommunication providers for real-time KYC, subscriber verification, and document digitization under tight 4-hour SLAs.",
      achievements: [
        "24/7 triple-redundant electrical & fiber infrastructure",
        "Over 1 million monthly subscriber records processed",
        "Automated optical alignment and deskewing integration",
      ],
      color: "from-teal-600 to-emerald-800",
    },
    {
      year: "2020",
      face: 2,
      title: "Sovereign Cloud & Memory Sandboxes",
      subtitle: "Zero Local Footprint Architecture",
      rotation: { x: 0, y: -180 },
      metric: "AES-256 GCM",
      stat: "0 Local Disk Writes",
      desc: "Pioneered the volatile RAM-only operator sandbox. Sensitive client documents are streamed, keyed in isolated browser containers, and wiped instantly upon task exit.",
      achievements: [
        "Eliminated all local hard drive persistence",
        "Air-gapped Master Key management via HSM tokens",
        "SOC-2 Type II audit readiness standard achieved",
      ],
      color: "from-[#0e6b38] to-slate-900",
    },
    {
      year: "2023",
      face: 3,
      title: "Clinical & Healthcare Stream",
      subtitle: "HIPAA Compliant Processing",
      rotation: { x: 0, y: -270 },
      metric: "99.98% Accuracy",
      stat: "350+ Operators",
      desc: "Launched high-precision medical prescription digitization and hospital insurance claims processing with micro-field masking to protect patient health information.",
      achievements: [
        "Full HIPAA compliance and DPDP protocol adherence",
        "Field-level jumbled queue prevents operator bias",
        "Sub-millisecond discrepancy detection engine",
      ],
      color: "from-green-600 to-teal-900",
    },
    {
      year: "2026",
      face: 4,
      title: "Institutional Redundant Facility",
      subtitle: "Next-Generation Operations Hub",
      rotation: { x: 90, y: 0 },
      metric: "24/7 Continuity",
      stat: "5M+ Records / mo",
      desc: "State-of-the-art multi-story institutional facility equipped with biometric access pods, dual power substations, and dedicated fiber rings connecting global enterprise partners.",
      achievements: [
        "99.99% operational uptime guarantee",
        "Automated ERP push integrations for Fortune 500s",
        "Industry-leading 99.8% verified accuracy guarantee",
      ],
      color: "from-emerald-400 to-[#0e6b38]",
    },
  ];

  // Auto-rotation when idle
  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setRotY((prev) => (prev + 0.3) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, [autoRotate]);

  const selectMilestone = (idx) => {
    setAutoRotate(false);
    setActiveFace(idx);
    setRotX(milestones[idx].rotation.x);
    setRotY(milestones[idx].rotation.y);
  };

  // Drag handlers
  const handleMouseDown = (e) => {
    setAutoRotate(false);
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    setRotY((prev) => prev + deltaX * 0.5);
    setRotX((prev) => Math.max(-60, Math.min(60, prev - deltaY * 0.5)));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const activeData = milestones[activeFace];

  return (
    <section
      className="py-20 bg-slate-950 text-white relative overflow-hidden border-y border-emerald-950/80 select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0,transparent_70%)] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold shadow-inner">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Interactive 3D Milestone Prism</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            A Decade of Scale &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400">
              Institutional Trust
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Drag the 3D Milestone Prism with your mouse or click any year below to inspect our
            growth from a dedicated 12-person operations pod to an institutional sovereign data facility.
          </p>

          {/* Milestone Timeline Navigation Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {milestones.map((m, idx) => (
              <button
                key={m.year}
                type="button"
                onClick={() => selectMilestone(idx)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 border ${
                  activeFace === idx
                    ? "bg-[#0e6b38] text-white border-emerald-400 shadow-lg shadow-emerald-500/30 scale-105"
                    : "bg-slate-900/90 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                }`}
              >
                <span>{m.year}</span>
                {activeFace === idx && <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setAutoRotate(!autoRotate)}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                autoRotate
                  ? "bg-emerald-950 text-emerald-300 border-emerald-500/50"
                  : "bg-slate-900 text-slate-400 border-slate-800"
              }`}
              title={autoRotate ? "Pause Auto-Rotation" : "Resume Auto-Rotation"}
            >
              <Rotate3d className={`w-4 h-4 ${autoRotate ? "animate-spin" : ""}`} style={{ animationDuration: "10s" }} />
            </button>
          </div>
        </div>

        {/* 3D Cube & Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: 3D Milestone Cube Viewport */}
          <div
            className="lg:col-span-6 flex flex-col items-center justify-center min-h-[420px] sm:min-h-[460px] relative cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
          >
            {/* Ground Ambient Reflection Ring */}
            <div className="absolute bottom-6 w-64 h-24 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none transform -rotate-6" />

            {/* 3D Scene Wrapper */}
            <div
              className="relative w-64 sm:w-72 h-64 sm:h-72"
              style={{
                perspective: "1200px",
                perspectiveOrigin: "50% 50%",
              }}
            >
              {/* 3D Rotating Cube Body */}
              <div
                className="w-full h-full relative transition-transform ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                  transitionDuration: isDragging ? "0ms" : "700ms",
                }}
              >
                {/* Face 1: FRONT (2014) */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-emerald-500/50 text-white flex flex-col justify-between shadow-2xl backdrop-blur-xl"
                  style={{ transform: "translateZ(130px)" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-2xl font-black text-emerald-400">2014</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300">
                      FOUNDATION
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Genesis &amp; Inception</h4>
                    <p className="text-xs text-slate-400 leading-snug">New Delhi Operations Pod with 12 Dedicated Workstations</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400 flex justify-between">
                    <span>Double-Key Entry</span>
                    <span>100K rec/mo</span>
                  </div>
                </div>

                {/* Face 2: RIGHT (2017) */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-teal-500/50 text-white flex flex-col justify-between shadow-2xl backdrop-blur-xl"
                  style={{ transform: "rotateY(90deg) translateZ(130px)" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-2xl font-black text-teal-400">2017</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-950 border border-teal-500/40 text-teal-300">
                      TELECOM SCALE
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Carrier Grade</h4>
                    <p className="text-xs text-slate-400 leading-snug">120+ Seats · 21-point live subscriber verification</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-teal-400 flex justify-between">
                    <span>Sub-4hr Turnaround</span>
                    <span>1.2M rec/mo</span>
                  </div>
                </div>

                {/* Face 3: BACK (2020) */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-emerald-400/50 text-white flex flex-col justify-between shadow-2xl backdrop-blur-xl"
                  style={{ transform: "rotateY(180deg) translateZ(130px)" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-2xl font-black text-emerald-400">2020</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300">
                      ZERO-STORAGE
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Volatile Sandboxes</h4>
                    <p className="text-xs text-slate-400 leading-snug">Zero local disk persistence · Cryptographic Master Keys</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400 flex justify-between">
                    <span>AES-256 GCM</span>
                    <span>SOC-2 Ready</span>
                  </div>
                </div>

                {/* Face 4: LEFT (2023) */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-green-500/50 text-white flex flex-col justify-between shadow-2xl backdrop-blur-xl"
                  style={{ transform: "rotateY(-90deg) translateZ(130px)" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-2xl font-black text-green-400">2023</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-950 border border-green-500/40 text-green-300">
                      HEALTHCARE
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Clinical Streams</h4>
                    <p className="text-xs text-slate-400 leading-snug">HIPAA compliance · Double-blind prescription digitization</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-green-400 flex justify-between">
                    <span>99.98% Accuracy</span>
                    <span>350+ Operators</span>
                  </div>
                </div>

                {/* Face 5: TOP (2026) */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-emerald-300/50 text-white flex flex-col justify-between shadow-2xl backdrop-blur-xl"
                  style={{ transform: "rotateX(90deg) translateZ(130px)" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-2xl font-black text-emerald-300">2026</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-400/40 text-emerald-200">
                      INSTITUTIONAL
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Sovereign Facility</h4>
                    <p className="text-xs text-slate-400 leading-snug">24/7 Redundant Hub · Multi-story operations center</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300 flex justify-between">
                    <span>99.8% SLA</span>
                    <span>5M+ rec/mo</span>
                  </div>
                </div>

                {/* Face 6: BOTTOM */}
                <div
                  className="absolute inset-0 rounded-3xl p-6 bg-gradient-to-br from-slate-950 to-slate-900 border-2 border-slate-800 text-slate-500 flex items-center justify-center"
                  style={{ transform: "rotateX(-90deg) translateZ(130px)" }}
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-slate-600">
                    ABDIVA INFOTECH CORP
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 text-xs text-slate-500 font-medium flex items-center gap-2">
              <Rotate3d className="w-3.5 h-3.5 text-emerald-400" />
              <span>Click &amp; drag anywhere to rotate 3D Prism in space</span>
            </div>
          </div>

          {/* Right Column: Deep Milestone Showcase Card */}
          <div className="lg:col-span-6 text-left">
            <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Year & Title Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    MILESTONE {activeFace + 1} OF 5
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                    {activeData.year} · {activeData.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{activeData.subtitle}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono text-xl font-black flex items-center justify-center shadow-lg">
                  {activeData.year.slice(2)}&apos;
                </div>
              </div>

              {/* Narrative */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {activeData.desc}
              </p>

              {/* Metric Highlights */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase">Operational Footprint</div>
                  <div className="text-base font-bold text-white">{activeData.metric}</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase">Monthly Capacity</div>
                  <div className="text-base font-bold text-emerald-400">{activeData.stat}</div>
                </div>
              </div>

              {/* Key Achievements */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Milestone Achievements
                </div>
                {activeData.achievements.map((ach, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-slate-200 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="pt-2 flex items-center justify-between border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => selectMilestone((activeFace - 1 + milestones.length) % milestones.length)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Year</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectMilestone((activeFace + 1) % milestones.length)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-xs font-bold text-white transition-all cursor-pointer shadow-md"
                >
                  <span>Next Milestone</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
