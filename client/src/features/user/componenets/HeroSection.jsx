import React from "react";
import heroImg from "../../../assets/hero.png";
import { ArrowRight, Play, CheckCircle2, ShieldAlert } from "lucide-react";

export default function HeroSection({
  isLoggedIn,
  handlePortalRedirect,
  onNavigate,
}) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-cover bg-no-repeat bg-[position:85%_center] sm:bg-[position:right_center] lg:bg-right pt-8 sm:pt-14 pb-16 sm:pb-24 min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex items-center"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-xl lg:max-w-xl xl:max-w-2xl space-y-4 sm:space-y-5 text-left">
          {/* B2B Notice Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-xs sm:text-sm font-bold text-amber-900 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span>B2B Data Entry Projects &bull; For Businesses &amp; Associates</span>
          </div>

          {/* Heading & Subtitle with Circular White Smoky Shadow */}
          <div className="relative inline-block w-full max-w-xl py-1">
            <div
              className="absolute -inset-4 sm:-inset-6 -z-10 rounded-[50px] sm:rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 92% 85% at 42% 48%, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.92) 50%, rgba(255, 255, 255, 0.40) 75%, rgba(255, 255, 255, 0) 100%)",
                filter: "blur(16px)",
              }}
            />

            {/* Hero Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-black tracking-tight text-slate-900 leading-[1.12]">
              Looking for <br />
              Reliable Data Entry <br />
              <span className="text-[#0e6b38]">&amp; Back Office Support?</span>
            </h1>

            {/* Subtitle Description */}
            <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-slate-700 leading-relaxed font-normal max-w-lg">
              Abdiva Infotech Pvt Ltd provides Data Entry Projects strictly for business purposes. We are not a job provider, recruitment agency, or employment company. We do not offer jobs, work-from-home jobs, or salary-based opportunities. Business enquiries only.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
            <button
              type="button"
              onClick={() => {
                if (isLoggedIn) handlePortalRedirect();
                else onNavigate("/contact");
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#0e6b38] hover:bg-[#0b542c] text-white px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Get Business Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#bpo-support"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-800 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-xs hover:border-slate-300 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-[#0e6b38] text-[#0e6b38]" />
              <span>View Services</span>
            </a>
          </div>

          {/* 4 Feature Checkmark Pills (Bottom Row) */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-3 text-xs sm:text-[13px] font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
              <span>Accurate &amp; On-Time</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
              <span>Cost-Effective</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
              <span>Flexible Engagement</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
              <span>Confidential &amp; Secure</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Wave Divider */}
      <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12 lg:h-14 text-white"
          preserveAspectRatio="none"
        >
          <path
            d="M0,32 C320,64 640,16 960,48 C1200,64 1360,24 1440,32 L1440,64 L0,64 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
