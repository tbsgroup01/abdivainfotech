import React from "react";
import Navbar from "../componenets/Navbar";
import PageBreadcrumbBanner from "../componenets/PageBreadcrumbBanner";
import AboutHero from "../componenets/AboutHero";
import About3DInteractivePrism from "../componenets/About3DInteractivePrism";
import AboutMissionValues from "../componenets/AboutMissionValues";
import AboutCompanySection from "../componenets/AboutCompanySection";
import AboutInfrastructure from "../componenets/AboutInfrastructure";
import AboutBpoSection from "../componenets/AboutBpoSection";
import CtaSection from "../componenets/CtaSection";
import Footer from "../componenets/Footer";

export default function AboutUsPage({ currentUser, onNavigate, onLogout }) {
  const handlePortalRedirect = () => {
    if (!currentUser) {
      if (onNavigate) onNavigate("/login");
      return;
    }
    if (currentUser?.role === "admin") {
      if (onNavigate) onNavigate("/admin");
    } else if (currentUser?.accessLevel === "Medical") {
      if (onNavigate) onNavigate("/operator/medical");
    } else {
      if (onNavigate) onNavigate("/operator/telecom");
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
      <main className="flex-1">
        <PageBreadcrumbBanner
          title="About Us"
          subtitle="Empowering Global Enterprises Through Precision Data Operations & ISO-Grade Governance"
          currentPage="About Us"
        />
        <AboutHero onNavigate={onNavigate} />
        <About3DInteractivePrism />
        <AboutMissionValues />
        <AboutCompanySection />
        <AboutInfrastructure />
        <AboutBpoSection />
        <CtaSection
          onNavigate={onNavigate}
          handlePortalRedirect={handlePortalRedirect}
        />
      </main>
      <Footer />
    </div>
  );
}
