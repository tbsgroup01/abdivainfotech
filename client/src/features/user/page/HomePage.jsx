import React from "react";
import Navbar from "../componenets/Navbar";
import HeroSection from "../componenets/HeroSection";
import ImportantBusinessNotice from "../componenets/ImportantBusinessNotice";
import StatsSection from "../componenets/StatsSection";
import AboutCompanySection from "../componenets/AboutCompanySection";
import AboutBpoSection from "../componenets/AboutBpoSection";
import SolutionsSection from "../componenets/SolutionsSection";
import FeaturesSection from "../componenets/FeaturesSection";
import WorkflowSection from "../componenets/WorkflowSection";
import CtaSection from "../componenets/CtaSection";
import Footer from "../componenets/Footer";

export default function HomePage({
  currentUser,
  onNavigate,
  onLogout,
}) {
  const isLoggedIn = !!currentUser;
  const userRole = currentUser?.role;

  const handlePortalRedirect = () => {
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

  return (
    <div className="min-h-screen w-full bg-white text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-clip">
      <Navbar
        currentUser={currentUser}
        onNavigate={onNavigate}
        onLogout={onLogout}
        handlePortalRedirect={handlePortalRedirect}
      />
      <HeroSection
        isLoggedIn={isLoggedIn}
        handlePortalRedirect={handlePortalRedirect}
        onNavigate={onNavigate}
      />
      <ImportantBusinessNotice onNavigate={onNavigate} />
      <StatsSection />
      <AboutCompanySection />
      <AboutBpoSection />
      <SolutionsSection handlePortalRedirect={handlePortalRedirect} />
      <FeaturesSection handlePortalRedirect={handlePortalRedirect} />
      <WorkflowSection />
      <CtaSection
        onNavigate={onNavigate}
        handlePortalRedirect={handlePortalRedirect}
      />
      <Footer />
    </div>
  );
}
