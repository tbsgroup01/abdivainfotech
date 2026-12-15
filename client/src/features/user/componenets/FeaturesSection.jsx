import React from "react";
import {
  Users,
  Monitor,
  ShieldCheck,
  Shuffle,
  BarChart3,
  Lock,
  ArrowRight,
} from "lucide-react";

export default function FeaturesSection({ handlePortalRedirect }) {
  return (
    <section id="features" className="py-10 sm:py-14 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3 text-center lg:text-left">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#0e6b38] border border-emerald-200/80">
              Why Abdiva
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
              Powerful Platform Capabilities
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto lg:mx-0">
              Built for scale, accuracy and operational excellence across
              distributed data teams.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handlePortalRedirect}
                className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full border border-slate-300 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-400 transition-colors cursor-pointer shadow-2xs"
              >
                <span>Explore All Features</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 hover:shadow-xs transition-shadow">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center border border-emerald-200/60">
                <Users className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                Role-Based Access
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Secure, isolated access for Admins, Supervisors &amp; Operators.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 hover:shadow-xs transition-shadow">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center border border-emerald-200/60">
                <Monitor className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                Real-Time Monitoring
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Live progress, productivity and operator quality metrics.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 hover:shadow-xs transition-shadow">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center border border-emerald-200/60">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                Multi-Level QA
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automated validations &amp; supervisory checks with remarks.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 hover:shadow-xs transition-shadow">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center border border-emerald-200/60">
                <Shuffle className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                Jumble &amp; Duplicate Mode
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Randomized record delivery to guarantee unbiased data entry.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 hover:shadow-xs transition-shadow">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center border border-emerald-200/60">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                Reports &amp; Analytics
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Comprehensive performance, accuracy and operational exports.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 hover:shadow-xs transition-shadow">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center border border-emerald-200/60">
                <Lock className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                Scalable &amp; Secure
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Enterprise-grade security, encrypted payloads and full audit
                logs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
