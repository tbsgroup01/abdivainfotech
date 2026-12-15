import React from "react";
import {
  ShieldAlert,
  Briefcase,
  AlertOctagon,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Building2,
} from "lucide-react";

export default function ImportantBusinessNotice({ onNavigate }) {
  return (
    <section className="relative w-full py-12 sm:py-16 bg-gradient-to-b from-amber-50/70 via-white to-slate-50/50 border-y border-amber-200/80 text-left">
      {/* Background ambient decorative orb */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Prominent Header Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-amber-300 shadow-xl space-y-8 relative overflow-hidden">
          {/* Top Golden & Red Header Stripe */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-amber-100">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-black uppercase tracking-wider shadow-2xs">
                <AlertOctagon className="w-4 h-4 text-red-600 shrink-0" />
                <span>BUSINESS PROJECTS ONLY &bull; NOT A JOB PROVIDER</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                IMPORTANT BUSINESS NOTICE
              </h2>
              <p className="text-base sm:text-lg font-bold text-amber-800">
                We Provide Business Projects &ndash; Not Jobs or Employment
              </p>
            </div>

            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <div className="p-3.5 rounded-2xl bg-amber-100/60 border border-amber-200 text-amber-900 flex items-center gap-2.5">
                <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0" />
                <div className="text-left text-xs font-semibold">
                  <span className="block font-bold text-slate-900">B2B Commercial Service</span>
                  <span className="text-amber-800">Zero Employment / Recruitment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Introduction Text */}
          <div className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal space-y-3">
            <p>
              <strong className="text-slate-900 font-bold">Abdiva Infotech Pvt Ltd</strong> is engaged in providing Data Entry Projects to businesses, companies, agencies, and eligible business associates across India.
            </p>
            <p className="text-slate-600">
              Our services are strictly intended for commercial business purposes, including:
            </p>
          </div>

          {/* 3 Core Business Project Services */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white text-[#0e6b38] flex items-center justify-center font-bold shadow-2xs shrink-0">
                <Briefcase className="w-5 h-5 text-[#0e6b38]" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Data Entry Projects</span>
                <span className="text-[11px] text-emerald-800 font-medium">B2B Commercial Contracts</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white text-[#0e6b38] flex items-center justify-center font-bold shadow-2xs shrink-0">
                <Briefcase className="w-5 h-5 text-[#0e6b38]" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Medical Data Entry Projects</span>
                <span className="text-[11px] text-emerald-800 font-medium">Institutional Form Processing</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white text-[#0e6b38] flex items-center justify-center font-bold shadow-2xs shrink-0">
                <Briefcase className="w-5 h-5 text-[#0e6b38]" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Non-Voice Data Entry Projects</span>
                <span className="text-[11px] text-emerald-800 font-medium">Back-Office BPO Delivery</span>
              </div>
            </div>
          </div>

          {/* Strict "Please Note" Clarification Box */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm sm:text-base">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Please Note (Strict Operational Policy)</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              We are a <strong className="font-semibold text-slate-900">Business Project Service Provider</strong>, not a recruitment agency or job placement company.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 font-medium">
              <div className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>We do not offer jobs or employment opportunities.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>We do not provide work-from-home jobs or salary-based positions.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>We do not conduct job recruitment or hiring through our project services.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0 mt-0.5" />
                <span>Our projects are intended for individuals operating as business associates, agencies, or independent business entities.</span>
              </div>
            </div>
          </div>

          {/* Prominent Red Warning Card */}
          <div className="p-5 rounded-2xl bg-red-50 border-2 border-red-200 text-red-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <AlertOctagon className="w-6 h-6 text-red-600 shrink-0" />
              <p className="text-xs sm:text-sm font-bold leading-relaxed">
                If you are looking for a job, vacancy, salary-based work, or employment, please do not submit a project inquiry.
              </p>
            </div>
          </div>

          {/* Footer Callout & Direct B2B Contact Button */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-slate-100">
            <div className="space-y-1">
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Business Enquiries Only
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-normal">
                If you are interested in taking up Data Entry Projects for business purposes, you are welcome to contact our team.
              </p>
              <div className="text-xs text-slate-500 pt-1">
                <strong className="text-slate-800">Abdiva Infotech Pvt Ltd</strong> &ndash; <em>Your Business Project Partner Across India.</em>
                <span className="block text-[11px] text-[#0e6b38] font-bold mt-0.5">
                  Innovating Today... Growing Tomorrow...
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate && onNavigate("/contact")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer shrink-0"
            >
              <span>Submit Business Project Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
