import React from "react";
import { Link } from "react-router-dom";
import logoImg from "../../../assets/logo.png";
import { Lock, ArrowRight, ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import FloatingContactBar from "./FloatingContactBar";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/aboutUs" },
    { name: "Our Services", path: "/services" },
    { name: "Data Entry Projects", path: "/data-entry-projects" },
    { name: "Industries", path: "/industries" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="mt-auto bg-slate-950 text-slate-400 border-t border-slate-800/90 relative overflow-hidden">
      {/* Subtle background ambient glow */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[250px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start text-left">
          {/* Column 1: Brand Logo, Description, Address & Live System Status (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" onClick={scrollToTop} className="inline-block group">
              <div className="bg-white px-3.5 py-2 rounded-2xl inline-block shadow-md border border-slate-200/80 transition-transform duration-300 group-hover:scale-[1.02]">
                <img
                  src={logoImg}
                  alt="Abdiva Infotech Pvt Ltd"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal max-w-sm">
              <strong className="text-slate-200 font-semibold">
                Abdiva Infotech Private Limited
              </strong>{" "}
              is an institutional BPO and data management company delivering
              zero-defect clinical digitization, telecom automation, and
              scalable back-office operations across India and global markets.
            </p>

            {/* Corporate Office & Contact Details Card */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-left space-y-3 shadow-md max-w-sm">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
                    Corporate Office Address
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    A-92, Ved Vyas Puri -Phase 1, Pocket A, Sector 2, Ansal's Sushant City, Meerut, Uttar Pradesh 250002, India
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-2.5 space-y-2.5">
                {/* Phone Number */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Mobile Number
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-200 font-mono">
                      <a href="tel:+918439370893" className="hover:text-emerald-400 transition-colors">
                        +91 8439370893
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Email Addresses
                    </span>
                    <div className="text-xs text-slate-200 font-mono space-y-0.5">
                      <div>
                        <a
                          href="mailto:info@abdivainfotech.com"
                          className="hover:text-emerald-400 transition-colors"
                        >
                          info@abdivainfotech.com
                        </a>
                      </div>
                      <div className="text-[11px] text-slate-400">
                       
                        <a
                          href="mailto:Sales@abdivainfotech.com"
                          className="text-emerald-400 hover:underline"
                        >
                          Sales@abdivainfotech.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>


          </div>

          {/* Column 2: Platform Navigation Pages (3 Cols) */}
          <div className="lg:col-span-3 lg:pl-4 space-y-4">
            <div className="space-y-1.5">
              <h4 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
                Platform Pages
              </h4>
              <div className="w-8 h-0.5 bg-emerald-500/80 rounded-full" />
            </div>

            <ul className="space-y-2.5 pt-1">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={scrollToTop}
                    className="text-slate-200 hover:text-emerald-400 transition-all duration-200 flex items-center gap-2.5 group text-sm sm:text-base font-semibold py-1"
                  >
                    <ChevronRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1.5 transition-all shrink-0 stroke-[2.5]" />
                    <span className="group-hover:translate-x-1 transition-transform">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Operator & Client Access Cards (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-1.5">
              <h4 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
                Operator &amp; Client Access
              </h4>
              <div className="w-8 h-0.5 bg-emerald-500/80 rounded-full" />
            </div>

            <div className="space-y-3.5 pt-1">
              {/* Operator Workspace Card */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all duration-300 shadow-lg space-y-2.5 text-left group">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-white transition-colors">
                    Operator Workspace
                  </span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-normal">
                  Secure browser sandbox for registered operators handling active
                  medical and telecom batches.
                </p>
                <div className="pt-0.5 flex items-center gap-3 text-xs font-semibold">
                  <Link
                    to="/login"
                    onClick={scrollToTop}
                    className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-slate-600 font-light">|</span>
                  <Link
                    to="/register"
                    onClick={scrollToTop}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Join Workforce
                  </Link>
                </div>
              </div>

              {/* Zero Local Storage Card */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 hover:border-emerald-800/60 transition-all duration-300 shadow-lg space-y-1.5 text-left">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-300">
                  <Lock className="w-4 h-4 text-emerald-400 stroke-[2.2]" />
                  <span>Zero Local Storage</span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-normal">
                  Session data lives strictly in encrypted volatile RAM and is
                  scrubbed immediately on exit.
                </p>
              </div>
              {/* Live Operational Status Pill */}
              <div className="pt-1">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300 shadow-inner">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Systems Status: All Services Operational (99.99%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar - generous bottom padding so floating WhatsApp/Chat pills never obscure it */}
      <div className="border-t border-slate-800/80 py-6 pb-15 text-center bg-slate-950/80 relative z-10 space-y-2">
        <div className="max-w-5xl mx-auto px-4 text-[11px] sm:text-xs text-slate-400 font-normal leading-relaxed">
          <strong className="text-amber-400 font-semibold">Important Notice:</strong> Abdiva Infotech Pvt Ltd is a B2B Business Project Service Provider. We provide Data Entry Projects strictly for business purposes to registered companies, agencies, and business associates. We are not a job provider, recruitment agency, or employment company. We do not offer jobs or salary-based positions.
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-slate-500 font-medium tracking-wide">
          &copy; {new Date().getFullYear()} Abdiva Infotech Pvt Ltd. All rights reserved.
        </div>
      </div>
      {/* Floating WhatsApp & Chat Us Floating Widgets */}
      <FloatingContactBar />
    </footer>
  );
}
