import React from "react";
import {
  Target,
  Compass,
  Shield,
  Zap,
  CheckCircle,
  Lock,
  Layers,
  HeartHandshake,
} from "lucide-react";

export default function AboutMissionValues() {
  const values = [
    {
      icon: Target,
      title: "Precision First",
      desc: "We enforce dual-pass verification and regex-level validation rules so no corrupted record ever reaches your production pipelines.",
      tag: "Zero-Defect Quality",
    },
    {
      icon: Lock,
      title: "Ironclad Security",
      desc: "Role-based access, watermarking, memory-only session handling, and NDA commitments safeguard every client payload.",
      tag: "Data Isolation",
    },
    {
      icon: Zap,
      title: "Operational Agility",
      desc: "Dynamic task distribution adapts to sudden spike loads and seasonal surges with zero latency and consistent SLA compliance.",
      tag: "Rapid Scaling",
    },
    {
      icon: HeartHandshake,
      title: "Transparent Partnership",
      desc: "Live throughput dashboards, supervisor remarks, and real-time discrepancy logs keep you in 100% control at all times.",
      tag: "Complete Visibility",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Mission & Vision Dual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="group relative rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#07361a] via-[#0b542c] to-[#0e6b38] text-white shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 group-hover:scale-125 transition-transform duration-700" />
            <div className="relative z-10 space-y-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center backdrop-blur-md">
                <Target className="w-6 h-6 text-emerald-300" />
              </div>
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">
                Our Mission
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                To eliminate data bottlenecks for scaling enterprises.
              </h2>
              <p className="text-sm sm:text-base text-emerald-100 leading-relaxed font-normal">
                We empower healthcare systems, telecommunication networks, and
                financial institutions by turning complex, unformatted, and
                multimodal physical documents into actionable, compliant digital
                records in record time.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div className="group relative rounded-3xl p-8 sm:p-10 bg-slate-900 text-white shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl border border-slate-800">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 group-hover:scale-125 transition-transform duration-700" />
            <div className="relative z-10 space-y-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center backdrop-blur-md">
                <Compass className="w-6 h-6 text-emerald-400" />
              </div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                Our Vision
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                The global gold standard in intelligent data operations.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                To build an enterprise ecosystem where technology accelerates
                human judgment — ensuring unmatched accuracy, zero friction,
                and absolute accountability in every single transaction processed.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#0e6b38] border border-emerald-200">
              Core Principles
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              The Values That Drive Every Keystroke
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Rigorous governance meets human dedication at every level of our
              organization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-left"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#0e6b38] border border-emerald-200/80 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="inline-block text-[11px] font-bold text-[#0e6b38] bg-emerald-50 px-2.5 py-1 rounded-full">
                      {val.tag}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
