import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export default function SolutionsHero({ onNavigate, handlePortalRedirect }) {
  const [activeChecklist, setActiveChecklist] = useState([
    { id: 1, label: "Data Entry", checked: true, detail: "Structured keying with real-time field validation" },
    { id: 2, label: "Form Processing", checked: true, detail: "Multi-page KYC, application, and survey digitizing" },
    { id: 3, label: "Document Scanning", checked: true, detail: "High-resolution optical alignment & cleanup" },
    { id: 4, label: "Back Office Support", checked: true, detail: "Exception resolving, indexing, and archival" },
    { id: 5, label: "BPO Services", checked: true, detail: "End-to-end dedicated team management" },
  ]);

  const toggleCheck = (id) => {
    setActiveChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-slate-50/40 pt-12 sm:pt-20 pb-16 sm:pb-24 border-b border-slate-100">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none -z-10">
        <div className="absolute -top-10 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-16 right-10 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Headline and Overview */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0e6b38] text-xs sm:text-sm font-semibold shadow-2xs">
              <Sparkles className="w-4 h-4 text-[#0e6b38]" />
              <span>Tailored Industry Solutions</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.14]">
              Specialized BPO &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e6b38] to-emerald-600">
                Data Operations
              </span>{" "}
              for Scaling Teams
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
              Whether you need rapid prescription digitization in healthcare or
              high-speed 21-point subscriber account validation in telecom, our
              managed operational streams deliver guaranteed accuracy with full
              regulatory compliance.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handlePortalRedirect}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <span>Access Solutions Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("/register")}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer"
              >
                Hire Managed Team
              </button>
            </div>

            {/* Quick Specs Bar */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-200">
              <div className="text-left">
                <div className="text-xl sm:text-2xl font-black text-slate-900">
                  99.8%
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Verified Accuracy
                </div>
              </div>
              <div className="text-left border-l border-slate-200 pl-3">
                <div className="text-xl sm:text-2xl font-black text-slate-900">
                  &lt; 4 Hrs
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Average Turnaround
                </div>
              </div>
              <div className="text-left border-l border-slate-200 pl-3">
                <div className="text-xl sm:text-2xl font-black text-[#0e6b38]">
                  Zero
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Data Leakage
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Laptop Checklist Mockup */}
          <div className="lg:col-span-6 relative perspective-1000">
            <div className="relative transform-style-3d group transition-transform duration-700 hover:rotate-y-3 hover:-rotate-x-2">
              {/* Laptop Shell Container */}
              <div className="bg-slate-900 rounded-[28px] sm:rounded-[36px] p-3 sm:p-4 shadow-2xl border-4 border-slate-800 relative overflow-hidden">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-700 mx-auto mb-2.5 shadow-inner" />

                {/* Laptop Screen Content */}
                <div className="bg-white rounded-2xl sm:rounded-[24px] p-4 sm:p-6 text-left space-y-4 shadow-inner relative overflow-hidden text-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-rose-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">
                      abdiva-solutions-matrix.app
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Active SLA
                    </span>
                  </div>

                  {/* Checklist Items */}
                  <div className="space-y-2.5 pt-1">
                    {activeChecklist.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleCheck(item.id)}
                        className={`flex items-center gap-3.5 p-3 rounded-xl border transition-all duration-300 cursor-pointer select-none ${
                          item.checked
                            ? "bg-emerald-50/70 border-emerald-200/90 shadow-2xs"
                            : "bg-slate-50/60 border-slate-200/60 opacity-60"
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform ${
                            item.checked
                              ? "bg-[#0e6b38] text-white shadow-2xs scale-105"
                              : "border-2 border-slate-300 text-transparent"
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 stroke-[2.6]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-slate-500 font-medium">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Status Footer */}
                  <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
                    <span className="flex items-center gap-1.5 font-semibold text-[#0e6b38]">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      Continuous 24/7 Processing
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-600">
                      5/5 Streams Ready
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating 3D Badge */}
              <div className="absolute -bottom-4 -left-3 sm:-left-5 bg-white/95 backdrop-blur-md border border-emerald-200 text-slate-800 rounded-2xl p-3.5 shadow-xl flex items-center gap-3 animate-float-slow">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center border border-emerald-200 font-bold shadow-2xs">
                  <ShieldCheck className="w-5 h-5 text-[#0e6b38]" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-slate-900">
                    Full Compliance Assured
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium">
                    HIPAA &amp; Telecom Standards
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
