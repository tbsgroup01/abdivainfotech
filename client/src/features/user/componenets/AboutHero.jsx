import React from "react";
import {
  TrendingUp,
  Users,
  CheckCircle2,
  Building2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import aboutImg from "../../../assets/about.png";

export default function AboutHero({ onNavigate }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-slate-50/40 pt-12 sm:pt-20 pb-16 sm:pb-24 border-b border-slate-100">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none -z-10">
        <div className="absolute -top-12 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-16 right-10 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Vision & Headline */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0e6b38] text-xs sm:text-sm font-semibold shadow-2xs">
              <Sparkles className="w-4 h-4 text-[#0e6b38]" />
              <span>About Abdiva Infotech Pvt Ltd</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.14]">
              Empowering Global Enterprises Through{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e6b38] to-emerald-600">
                Precision Data Operations
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
              For over a decade, Abdiva Infotech has served as the backbone for
              high-growth companies and global institutions. We bridge human
              expertise with automated validation frameworks to deliver zero-defect
              data processing, document digitization, and scalable back-office
              infrastructure.
            </p>

            {/* Value checklist pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>ISO &amp; SOC-Grade Confidentiality</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>99.8% Verified Accuracy SLA</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>Dual-Tier Supervisory Quality Audits</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>24/7 Redundant Operations Center</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("/register")}
                className="px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                Partner With Us
              </button>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("/solutions")}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer"
              >
                Explore Solutions
              </button>
            </div>
          </div>

          {/* Right Column: 3D Perspective Visual Display */}
          <div className="lg:col-span-5 relative perspective-1000">
            <div className="relative transform-style-3d group transition-transform duration-700 hover:rotate-y-3 hover:-rotate-x-2">
              {/* Main Photo Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
                <img
                  src={aboutImg}
                  alt="Abdiva Infotech Headquarters"
                  className="w-full h-80 sm:h-96 object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 text-white text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/30 backdrop-blur-md border border-emerald-300/40 text-[11px] font-bold text-emerald-200 mb-1">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>State-Of-The-Art Operations Hub</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold">
                    Abdiva Infotech Corporate Center
                  </h3>
                  <p className="text-xs text-slate-300">
                    High-throughput data sanitization &amp; quality control center.
                  </p>
                </div>
              </div>

              {/* Floating 3D Badge 1: 99.8% Accuracy */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3.5 shadow-xl flex items-center gap-3 animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#0e6b38] shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-base font-extrabold text-slate-900 leading-tight">
                    99.8%
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    Verified Quality Rate
                  </div>
                </div>
              </div>

              {/* Floating 3D Badge 2: 100+ Team */}
              <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3.5 shadow-xl flex items-center gap-3 animate-float-reverse">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#0e6b38] shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-base font-extrabold text-slate-900 leading-tight">
                    100+
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    Trained Operators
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
