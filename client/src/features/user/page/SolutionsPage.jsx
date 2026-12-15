import React from "react";
import Navbar from "../componenets/Navbar";
import PageBreadcrumbBanner from "../componenets/PageBreadcrumbBanner";
import SolutionsHero from "../componenets/SolutionsHero";
import Solutions3DSpatialDeck from "../componenets/Solutions3DSpatialDeck";
import SolutionsStreamsDetail from "../componenets/SolutionsStreamsDetail";
import SolutionsBpoCatalog from "../componenets/SolutionsBpoCatalog";
import CtaSection from "../componenets/CtaSection";
import Footer from "../componenets/Footer";

export default function SolutionsPage({ currentUser, onNavigate, onLogout }) {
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
          title="Our Services & Solutions"
          subtitle="Specialized BPO, Form Processing & Managed Data Operations for Scaling Teams"
          currentPage="Our Services"
        />
        <SolutionsHero
          onNavigate={onNavigate}
          handlePortalRedirect={handlePortalRedirect}
        />
        <Solutions3DSpatialDeck handlePortalRedirect={handlePortalRedirect} />
        <SolutionsStreamsDetail handlePortalRedirect={handlePortalRedirect} />
        <SolutionsBpoCatalog onNavigate={onNavigate} />
        <CtaSection
          onNavigate={onNavigate}
          handlePortalRedirect={handlePortalRedirect}
        />
      </main>
      <Footer />
    </div>
  );
}
