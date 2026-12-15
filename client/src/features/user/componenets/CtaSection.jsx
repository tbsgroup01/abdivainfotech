import React from "react";
import { Handshake, ArrowRight } from "lucide-react";

export default function CtaSection({ onNavigate, handlePortalRedirect }) {
  return (
    <section className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="bg-gradient-to-r from-[#07361a] via-[#0e6b38] to-[#084020] rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:px-8 lg:py-6 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 border border-emerald-600/40 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/10 pointer-events-none" />

        <div className="flex items-center gap-3.5 sm:gap-4 w-full md:w-auto relative z-10 text-left">
          <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 shadow-inner">
            <Handshake className="w-7 h-7 sm:w-8 sm:h-8 text-white stroke-[1.8]" />
          </div>

          <div className="space-y-0.5">
            <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-white tracking-tight leading-snug">
              Hire a Freelance BPO Team Today!
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium tracking-wide flex items-center gap-2 flex-wrap">
              <span>Reliable</span>
              <span className="text-emerald-300/60 font-light">|</span>
              <span>Affordable</span>
              <span className="text-emerald-300/60 font-light">|</span>
              <span>Professional</span>
            </p>
          </div>
        </div>

        <div className="hidden md:block h-9 w-[1.5px] bg-white/30 relative z-10" />

        <div className="w-full md:w-auto flex items-center justify-end relative z-10 shrink-0">
          <button
            type="button"
            onClick={() =>
              onNavigate ? onNavigate("/register") : handlePortalRedirect()
            }
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4 text-slate-900" />
          </button>
        </div>
      </div>
    </section>
  );
}
