import React from "react";
import { Network, Users, Layers, Headphones } from "lucide-react";

export default function StatsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 lg:-mt-12 relative z-20">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg border border-slate-100/90 px-6 sm:px-8 lg:px-10 py-3.5 sm:py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-center">
          {/* 1. 10+ Years Experience */}
          <div className="flex items-center gap-3">
            <Network className="w-6 h-6 sm:w-7 sm:h-7 text-[#0e6b38] shrink-0 stroke-[2.2]" />
            <div className="text-left">
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                10+ Years
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-medium leading-tight">
                Experience
              </div>
            </div>
          </div>

          {/* 2. 100+ Skilled Professionals */}
          <div className="flex items-center gap-3 lg:border-l lg:border-slate-200/80 lg:pl-6">
            <Users className="w-6 h-6 sm:w-7 sm:h-7 text-[#0e6b38] shrink-0 stroke-[2.2]" />
            <div className="text-left">
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                100+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-medium leading-tight">
                Skilled Professionals
              </div>
            </div>
          </div>

          {/* 3. 500+ Projects Delivered */}
          <div className="flex items-center gap-3 lg:border-l lg:border-slate-200/80 lg:pl-6">
            <Layers className="w-6 h-6 sm:w-7 sm:h-7 text-[#0e6b38] shrink-0 stroke-[2.2]" />
            <div className="text-left">
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                500+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-medium leading-tight">
                Projects Delivered
              </div>
            </div>
          </div>

          {/* 4. 24/7 Operational Support */}
          <div className="flex items-center gap-3 lg:border-l lg:border-slate-200/80 lg:pl-6">
            <Headphones className="w-6 h-6 sm:w-7 sm:h-7 text-[#0e6b38] shrink-0 stroke-[2.2]" />
            <div className="text-left">
              <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                24/7
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-medium leading-tight">
                Operational Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
