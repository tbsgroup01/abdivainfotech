import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logoImg from "../../../assets/logo.png";
import {
  ArrowRight,
  LogOut,
  Menu,
  X,
  ChevronRight,
  UserPlus,
  AlertOctagon,
} from "lucide-react";

export default function Navbar({
  currentUser,
  onNavigate: propNavigate,
  onLogout,
  handlePortalRedirect: propPortalRedirect,
}) {
  const routerNavigate = useNavigate();
  const onNavigate = propNavigate || routerNavigate;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLoggedIn = !!currentUser;
  const userRole = currentUser?.role;
  const username = currentUser?.username || currentUser?.email || "User";
  const roleLabel = userRole === "admin" ? "Admin" : "Operator";

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handlePortalRedirect = () => {
    if (propPortalRedirect) {
      propPortalRedirect();
      return;
    }
    if (!isLoggedIn) {
      onNavigate("/login");
      return;
    }
    if (userRole === "admin") {
      onNavigate("/admin");
    } else if (currentUser?.accessLevel === "Medical") {
      onNavigate("/operator/medical");
    } else {
      onNavigate("/operator/telecom");
    }
  };

  const getNavLinkClass = ({ isActive }) =>
    isActive
      ? "text-[#0e6b38] font-bold text-[14px] xl:text-[15px] 2xl:text-[15.5px] py-2 px-2.5 xl:px-3 relative after:content-[''] after:absolute after:-bottom-1.5 after:left-2.5 after:right-2.5 xl:after:left-3 xl:after:right-3 after:h-[2.5px] after:bg-[#0e6b38] after:rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer"
      : "text-slate-700 hover:text-[#0e6b38] font-medium text-[14px] xl:text-[15px] 2xl:text-[15.5px] py-2 px-2.5 xl:px-3 rounded-lg hover:bg-emerald-50/50 transition-all duration-200 whitespace-nowrap cursor-pointer";

  const getMobileNavLinkClass = ({ isActive }) =>
    `flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all ${
      isActive
        ? "bg-emerald-50 text-[#0e6b38] font-bold border-l-4 border-[#0e6b38]"
        : "text-slate-700 hover:bg-slate-50 hover:text-[#0e6b38] font-medium"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/70 shadow-[0_2px_12px_-2px_rgba(0,0,0,0.04)] transition-all duration-300">
      {/* Top Red & Amber Announcement Banner with Fixed Badge & Running Marquee Ticker */}
      <div className="relative w-full bg-gradient-to-r from-red-700 via-amber-600 to-red-700 text-white text-[11px] sm:text-xs md:text-[12.5px] py-1.5 sm:py-2 border-b border-red-800 shadow-2xs select-none flex items-center overflow-hidden">
        {/* Left: Fixed / Static 'NOTICE' Badge (Notice wahi rahega) */}
        <div className="relative z-20 shrink-0 pl-2.5 sm:pl-5 pr-2 sm:pr-3 flex items-center bg-red-700 shadow-[4px_0_12px_rgba(185,28,28,0.7)]">
          <span className="inline-flex items-center gap-1.5 bg-black/35 px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-amber-200 border border-amber-300/30 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-ping inline-block" />
            Notice
          </span>
        </div>

        {/* Center & Right: Infinite Smooth Moving Marquee Text (Text chalte rahega) */}
        <div className="relative w-full overflow-hidden flex items-center min-w-0">
          {/* Subtle soft gradient fade mask on left edge */}
          <div className="absolute left-0 top-0 bottom-0 w-4 sm:w-8 bg-gradient-to-r from-red-700/80 to-transparent z-10 pointer-events-none" />

          <div className="animate-notice-marquee py-0.5 flex items-center font-bold tracking-wide cursor-default">
            {/* Segment 1 */}
            <span className="inline-flex items-center gap-2.5 px-6 shrink-0">
              <strong className="text-amber-200 font-extrabold uppercase">
                BUSINESS PROJECTS ONLY &bull; NOT A JOB PROVIDER:
              </strong>
              <span>
                Abdiva Infotech Pvt Ltd provides Data Entry Projects strictly for business purposes. No Jobs, No Employment, No Recruitment.
              </span>
              <span className="text-amber-300 font-mono font-normal opacity-80 px-1">&bull;&bull;&bull;</span>
            </span>

            {/* Segment 2 (Duplicate for continuous seamless loop) */}
            <span className="inline-flex items-center gap-2.5 px-6 shrink-0">
              <strong className="text-amber-200 font-extrabold uppercase">
                BUSINESS PROJECTS ONLY &bull; NOT A JOB PROVIDER:
              </strong>
              <span>
                Abdiva Infotech Pvt Ltd provides Data Entry Projects strictly for business purposes. No Jobs, No Employment, No Recruitment.
              </span>
              <span className="text-amber-300 font-mono font-normal opacity-80 px-1">&bull;&bull;&bull;</span>
            </span>

            {/* Segment 3 */}
            <span className="inline-flex items-center gap-2.5 px-6 shrink-0">
              <strong className="text-amber-200 font-extrabold uppercase">
                BUSINESS PROJECTS ONLY &bull; NOT A JOB PROVIDER:
              </strong>
              <span>
                Abdiva Infotech Pvt Ltd provides Data Entry Projects strictly for business purposes. No Jobs, No Employment, No Recruitment.
              </span>
              <span className="text-amber-300 font-mono font-normal opacity-80 px-1">&bull;&bull;&bull;</span>
            </span>
          </div>

          {/* Subtle soft gradient fade mask on right edge */}
          <div className="absolute right-0 top-0 bottom-0 w-4 sm:w-8 bg-gradient-to-l from-red-700/80 to-transparent z-10 pointer-events-none" />
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 h-20 flex items-center justify-between gap-4 xl:gap-8">
        {/* Left: Brand Logo */}
        <div
          className="flex items-center gap-2 sm:gap-3 cursor-pointer group select-none shrink-0 py-1"
          onClick={() => onNavigate("/")}
        >
          <img
            src={logoImg}
            alt="Abdiva Infotech Pvt Ltd"
            className="h-10 sm:h-11 w-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
        </div>

        {/* Center Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2.5 2xl:gap-4 text-slate-700">
          <NavLink to="/" end className={getNavLinkClass}>
            Home
          </NavLink>
          <NavLink to="/aboutUs" className={getNavLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/services" className={getNavLinkClass}>
            Our Services
          </NavLink>
          <NavLink to="/data-entry-projects" className={getNavLinkClass}>
            Data Entry Projects
          </NavLink>
          <NavLink to="/industries" className={getNavLinkClass}>
            Industries
          </NavLink>
          <NavLink to="/portfolio" className={getNavLinkClass}>
            Portfolio
          </NavLink>
          <NavLink to="/contact" className={getNavLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* Right Action Buttons (Desktop / Tablet) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {isLoggedIn ? (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePortalRedirect}
                className="h-10 px-5 rounded-full text-xs font-bold text-white bg-[#0e6b38] hover:bg-[#0b542c] transition-all cursor-pointer shadow-xs hover:shadow-md flex items-center gap-2 active:scale-95 whitespace-nowrap"
              >
                <span>Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="w-10 h-10 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate("/register")}
                className="h-10 px-5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 hover:text-[#0e6b38] border border-slate-200 hover:border-emerald-300 transition-all cursor-pointer shadow-2xs hover:shadow-xs active:scale-95 flex items-center justify-center whitespace-nowrap"
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/login")}
                className="h-10 px-5 sm:px-6 rounded-full text-xs sm:text-sm font-bold text-white bg-[#0e6b38] hover:bg-[#0b542c] transition-all cursor-pointer shadow-xs hover:shadow-md flex items-center gap-2 active:scale-95 whitespace-nowrap"
              >
                <span>Login</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex lg:hidden items-center gap-2.5">
          {!isLoggedIn ? (
            <button
              type="button"
              onClick={() => onNavigate("/login")}
              className="px-3.5 py-2 rounded-full text-xs font-bold text-white bg-[#0e6b38] hover:bg-[#0b542c] transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <span>Login</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePortalRedirect}
              className="px-3.5 py-2 rounded-full text-xs font-bold text-white bg-[#0e6b38] hover:bg-[#0b542c] transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
            >
              <span>Portal</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-slate-700" />
            ) : (
              <Menu className="w-5 h-5 text-slate-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-20 bg-black/25 backdrop-blur-[2px] z-40 lg:hidden animate-in fade-in duration-200"
            onClick={closeMobileMenu}
          />

          <div className="lg:hidden absolute top-full left-0 right-0 w-full z-50 border-b border-slate-200/90 bg-white/98 backdrop-blur-md px-5 py-5 space-y-4 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-200 text-left">
            <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
              <NavLink
                to="/"
                end
                onClick={closeMobileMenu}
                className={getMobileNavLinkClass}
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
              <NavLink
                to="/aboutUs"
                onClick={closeMobileMenu}
                className={getMobileNavLinkClass}
              >
                <span>About Us</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
              <NavLink
                to="/services"
                onClick={closeMobileMenu}
                className={getMobileNavLinkClass}
              >
                <span>Our Services</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
              <NavLink
                to="/data-entry-projects"
                onClick={closeMobileMenu}
                className={getMobileNavLinkClass}
              >
                <span>Data Entry Projects</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
              <NavLink
                to="/industries"
                onClick={closeMobileMenu}
                className={getMobileNavLinkClass}
              >
                <span>Industries</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
              <NavLink
                to="/portfolio"
                onClick={closeMobileMenu}
                className={getMobileNavLinkClass}
              >
                <span>Portfolio</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
              <NavLink
                to="/contact"
                onClick={closeMobileMenu}
                className={getMobileNavLinkClass}
              >
                <span>Contact Us</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
            </nav>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              {isLoggedIn ? (
                <>
                  <div className="text-xs text-slate-500 px-3 py-1">
                    Signed in as{" "}
                    <strong className="text-slate-800">{username}</strong> (
                    {userRole})
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      handlePortalRedirect();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#0e6b38] hover:bg-[#0b542c]"
                  >
                    <span>Open Operator Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      onLogout();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      onNavigate("/login");
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#0e6b38] hover:bg-[#0b542c]"
                  >
                    <span>Login to Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      onNavigate("/register");
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-slate-500" />
                    <span>New Operator Registration</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
