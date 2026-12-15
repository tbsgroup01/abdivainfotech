import React from "react";
import bpoFacilityImg from "../../../assets/bpo-infrastructure-facility.jpg";
import {
  Server,
  Cpu,
  Wifi,
  ShieldAlert,
  BatteryCharging,
  MonitorCheck,
  CheckCircle2,
  Lock,
} from "lucide-react";

export default function AboutInfrastructure() {
  const specs = [
    {
      icon: ShieldAlert,
      title: "Biometric Clean-Room Facility",
      desc: "Strict clean-desk environment with biometric checkpoints, locker restrictions, and zero personal recording devices permitted on the operations floor.",
    },
    {
      icon: Wifi,
      title: "Triple-Redundant Fiber Uplinks",
      desc: "Dual tier-1 ISP leased lines with automatic BGP sub-second failover ensuring 99.99% active connectivity.",
    },
    {
      icon: BatteryCharging,
      title: "Uninterrupted 24/7 Power Backup",
      desc: "Dual online heavy-duty UPS clusters backed by dedicated on-premise diesel generators with instant automated cutover.",
    },
    {
      icon: MonitorCheck,
      title: "Isolated Dual-Display Workstations",
      desc: "Purpose-built operator terminals locked down against external USB media, external browsing, or unauthorized screenshots.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-50/60 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#0e6b38] border border-emerald-200">
            Physical &amp; Network Resilience
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Enterprise Infrastructure Built for Non-Stop Continuity
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            When you outsource mission-critical workflows to Abdiva Infotech, you
            leverage world-class facility security and operational uptime.
          </p>
        </div>

        {/* Featured Facility Architectural Showcase Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-950 group h-80 sm:h-96 lg:h-[420px] text-left">
          <img
            src={bpoFacilityImg}
            alt="Abdiva Infotech State-Of-The-Art BPO Clean Room Facility"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-slate-950/20 pointer-events-none" />

          {/* Top Badges */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-xs font-bold text-white shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>SECURE OPERATIONS FLOOR · MEERUT HUB</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-300/40 text-xs font-bold text-emerald-200 shadow-md">
              <Lock className="w-3.5 h-3.5" />
              <span>ISO 27001 &amp; SOC-2 TYPE II COMPLIANT</span>
            </div>
          </div>

          {/* Bottom Overlay Content */}
          <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 text-white flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300 block">
                Mission-Critical BPO Operations
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                Tier-3 Sovereign Infrastructure with Biometric Perimeter Defense
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal hidden sm:block">
                Purpose-built data operations floor hosting 200+ dedicated operator stations, redundant dual fiber uplinks, automatic UPS cutover, and strict air-gapped workstations.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center">
                <div className="text-xs font-mono text-slate-400">Network Uptime</div>
                <div className="text-base sm:text-lg font-black text-emerald-300 font-mono">99.99%</div>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center">
                <div className="text-xs font-mono text-slate-400">Local Storage</div>
                <div className="text-base sm:text-lg font-black text-white font-mono">0 MB / RAM Only</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {specs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex items-start gap-5 text-left group"
              >
                <div className="w-13 h-13 rounded-2xl bg-emerald-50 text-[#0e6b38] border border-emerald-200/70 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
