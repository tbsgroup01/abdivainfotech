import React from "react";
import { Link } from "react-router-dom";
import { Home, ChevronRight, Sparkles } from "lucide-react";
import defaultBannerBg from "../../../assets/breadcrumb-banner.jpg";

export default function PageBreadcrumbBanner({
  title,
  subtitle,
  badge = "Abdiva Infotech Pvt Ltd",
  currentPage,
  parents = [],
  bgImage,
}) {
  const imageSource = bgImage || defaultBannerBg;

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-200 text-center select-none">
      {/* Minimalist Corporate Header Banner Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 pointer-events-none"
        style={{ backgroundImage: `url(${imageSource})` }}
      />

      {/* Subtle Bottom Light Edge for clean separation */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 sm:space-y-5">
        {/* Top Badge */}
        {badge && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-emerald-200 text-[#0e6b38] text-xs sm:text-sm font-semibold shadow-xs backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#0e6b38]" />
            <span>{badge}</span>
          </div>
        )}

        {/* Main Big Centered Title (Similar to Reference Image) */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.14]">
          {title}
        </h1>

        {/* Optional Subtitle */}
        {subtitle && (
          <p className="text-xs sm:text-sm lg:text-base text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* Centered Breadcrumb Trail Navigation */}
        <div className="pt-1">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-white/95 border border-slate-200 shadow-sm text-xs sm:text-sm font-medium text-slate-600 backdrop-blur-md"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0e6b38] transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-[#0e6b38]" />
              <span>Home</span>
            </Link>

            {parents.map((parent, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <Link
                  to={parent.path}
                  className="hover:text-[#0e6b38] transition-colors"
                >
                  {parent.label}
                </Link>
              </React.Fragment>
            ))}

            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />

            <span className="text-[#0e6b38] font-bold">
              {currentPage || title}
            </span>
          </nav>
        </div>
      </div>
    </section>
  );
}
