import React from "react";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import industriesHeroImg from "../../../assets/industries-hero.jpg";

export default function IndustriesHero({ onNavigate }) {
  const handleScrollToVerticals = () => {
    const el = document.getElementById("verticals-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-slate-50/40 pt-12 sm:pt-20 pb-16 sm:pb-20 border-b border-slate-100 text-left">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none -z-10">
        <div className="absolute -top-10 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-16 right-10 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading, Scope & Compliance Badges */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0e6b38] text-xs sm:text-sm font-semibold shadow-2xs">
              <Sparkles className="w-4 h-4 text-[#0e6b38]" />
              <span>Industry-Specific Operations</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Engineered For Regulated{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e6b38] to-emerald-600">
                Global Industries
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
              We understand that every sector operates under unique regulatory standards and data sensitivities.
              Abdiva Infotech tailors workflow routing, security perimeters, and operator credentials to meet your exact industry compliance requirements.
            </p>

            {/* Compliance checklist pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>HIPAA &amp; SOC-2 Audit Certified</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>21-Point Telecom KYC Clearance</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>Double-Blind Banking Ledgers</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                <span>Cross-Border Logistics Manifests</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleScrollToVerticals}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <span>Explore 6 Verticals</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("/contact")}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer"
              >
                Inquire For Custom SLA
              </button>
            </div>
          </div>

          {/* Right Column: High Quality Regulated Industries Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 group">
              <img
                src={industriesHeroImg}
                alt="Global Regulated Industries BPO Operations"
                className="w-full h-80 sm:h-96 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none" />

              {/* Top-right floating badge */}
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>6 Regulated Sectors</span>
                </span>
              </div>

              {/* Bottom info banner */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
                  Enterprise Multi-Sector Delivery
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  Unified Compliance &amp; Precision BPO Architecture
                </h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                  Air-gapped clinical, financial, carrier, and municipal data conversion protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
