import React, { useState } from "react";
import Navbar from "../componenets/Navbar";
import PageBreadcrumbBanner from "../componenets/PageBreadcrumbBanner";
import IndustriesHero from "../componenets/IndustriesHero";
import Footer from "../componenets/Footer";
import CtaSection from "../componenets/CtaSection";
import Features3DGyroscopeCore from "../componenets/Features3DGyroscopeCore";
import {
  Stethoscope,
  Radio,
  Building,
  Scale,
  Truck,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function IndustriesPage({ currentUser, onNavigate, onLogout }) {
  const [selectedIndustry, setSelectedIndustry] = useState(0);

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

  const industries = [
    {
      id: 0,
      name: "Healthcare & Pharmaceuticals",
      icon: Stethoscope,
      sla: "99.98% HIPAA Certified",
      desc: "Zero-defect clinical prescription transcription, inpatient hospital records, lab diagnostics, and insurance claim adjudication.",
      capabilities: [
        "CMS-1500 & UB-04 claim entry",
        "Physician prescription keying with dosage cross-checks",
        "Volatile RAM isolation for patient health information",
      ],
    },
    {
      id: 1,
      name: "Telecommunications & ISP",
      icon: Radio,
      sla: "Tier-1 Carrier Standard",
      desc: "High-volume customer acquisition form (CAF) verification, SIM card activation digitizing, and 21-point subscriber KYC checks under strict 4-hour SLAs.",
      capabilities: [
        "National CAF verification & eKYC verification",
        "21-point carrier compliance checklist certification",
        "Over 1.2 million monthly subscriber records processed",
      ],
    },
    {
      id: 2,
      name: "Banking & Financial Services",
      icon: Building,
      sla: "SOC-2 Type II Certified",
      desc: "Accurate ledger extraction, bank statement reconciliation, loan application digitizing, and fraud detection audits.",
      capabilities: [
        "Double-blind financial ledger transcription",
        "Invoice & multi-currency payment reconciliation",
        "Cryptographic audit trails with millisecond timestamps",
      ],
    },
    {
      id: 3,
      name: "Legal & Public Sector",
      icon: Scale,
      sla: "100% Chain-of-Custody",
      desc: "Historical deed and title digitization, municipal census indexing, and compliance records management with air-gapped security.",
      capabilities: [
        "Deed & municipal registry table compilation",
        "Chain-of-custody tracking with SHA-256 signatures",
        "Optical cleanup and background noise removal",
      ],
    },
    {
      id: 4,
      name: "Logistics, Shipping & Freight",
      icon: Truck,
      sla: "24/7 Global Time-Zone Shifts",
      desc: "Cross-border airway bills (AWB), customs declarations, bills of lading, and freight manifest transcription.",
      capabilities: [
        "Airway bill & customs declaration processing",
        "Cross-docking manifest validation",
        "Multi-timezone shifts covering US, EMEA, and APAC",
      ],
    },
    {
      id: 5,
      name: "E-Commerce & Retail",
      icon: ShoppingBag,
      sla: "< 2 Hours Turnaround",
      desc: "Rapid product catalog onboarding, SKU attribute extraction, vendor invoice auditing, and inventory master database updates.",
      capabilities: [
        "Product catalog indexing & tag taxonomy",
        "Multi-vendor invoice matching and price verification",
        "Real-time cloud database syncing",
      ],
    },
  ];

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
          title="Industries We Serve"
          subtitle="Tailored Data Operations, Regulatory Compliance & Workflows Across Global Sectors"
          currentPage="Industries"
        />

        {/* Industries Hero Component */}
        <IndustriesHero onNavigate={onNavigate} />

        {/* 3D Gyroscope Engine Component */}
        <Features3DGyroscopeCore handlePortalRedirect={handlePortalRedirect} />

        {/* Industry Cards Grid */}
        <section id="verticals-grid" className="py-16 sm:py-20 bg-white border-b border-slate-100 text-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Specialized Verticals We Serve
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Backed by 10+ years of operational history, SOC-2 readiness, and strict double-blind supervision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind, idx) => {
                const Icon = ind.icon;
                return (
                  <div
                    key={ind.id}
                    className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0e6b38] flex items-center justify-center">
                          <Icon className="w-6 h-6 stroke-[2]" />
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                          {ind.sla}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{ind.name}</h4>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                          {ind.desc}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        {ind.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate("/contact")}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-[#0e6b38] text-[#0e6b38] hover:text-white font-bold text-xs transition-colors cursor-pointer"
                      >
                        <span>Request Industry Brief</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <CtaSection
          onNavigate={onNavigate}
          handlePortalRedirect={handlePortalRedirect}
        />
      </main>

      <Footer />
    </div>
  );
}
