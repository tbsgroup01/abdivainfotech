import React from "react";
import Navbar from "../componenets/Navbar";
import PageBreadcrumbBanner from "../componenets/PageBreadcrumbBanner";
import Footer from "../componenets/Footer";
import CtaSection from "../componenets/CtaSection";
import WorkflowIsometricPipeline3D from "../componenets/WorkflowIsometricPipeline3D";
import projectTelecomDataImg from "../../../assets/project-telecom-data.jpg";
import projectMedicalDataImg from "../../../assets/project-medical-data.jpg";
import projectExcelDataImg from "../../../assets/project-excel-processing.jpg";
import projectOfflineDataImg from "../../../assets/project-offline-data.jpg";
import portfolioHeroImg from "../../../assets/portfolio-hero.jpg";
import {
  Award,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building2,
  Users,
  FileCheck,
} from "lucide-react";

export default function PortfolioPage({ currentUser, onNavigate, onLogout }) {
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

  const caseStudies = [
    {
      title: "Tier-1 Telecom Subscriber Digitization",
      client: "Leading National Telecom Carrier",
      image: projectTelecomDataImg,
      volume: "1,200,000 CAF / Month",
      result: "99.92% Audit Compliance · < 3 Hr Turnaround",
      desc: "Migrated from legacy decentralized keying to Abdiva Infotech's centralized 21-point verification pod, reducing rejection rates by 84% across 4 states.",
    },
    {
      title: "Hospital Network Prescription Stream",
      client: "Multi-State Healthcare System",
      image: projectMedicalDataImg,
      volume: "450,000 Patient Records / Year",
      result: "100% HIPAA Compliance · Zero Data Leakage",
      desc: "Deployed volatile memory sandboxes with blind double-key entry, enabling rapid digitized EHR indexing without exposing patient identifiers.",
    },
    {
      title: "Banking Ledger & Invoice Extraction",
      client: "Commercial Lending Institution",
      image: projectExcelDataImg,
      volume: "15,000 Financial Docs / Day",
      result: "99.8% Tabular Accuracy · Same-Day Delivery",
      desc: "Extracted multi-column financial statements and bank vouchers with automated reconciliation formulas and supervisory discrepancy signoffs.",
    },
    {
      title: "Municipal Land Deeds & Archive Digitizing",
      client: "Regional Government Urban Registry",
      image: projectOfflineDataImg,
      volume: "2,500,000 Legacy Deeds Scanned & Keyed",
      result: "Searchable Master Archive in PDF/A & SQL",
      desc: "Restored and indexed century-old physical land records with optical edge deskewing, margin cleanup, and double-key data entry.",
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
          title="Our Portfolio & Case Studies"
          subtitle="A Decade of Enterprise Document Digitization & High-Volume BPO Milestones"
          currentPage="Portfolio"
        />
        {/* Portfolio Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-slate-50/40 pt-12 sm:pt-20 pb-16 sm:pb-20 border-b border-slate-100 text-left">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none -z-10">
            <div className="absolute -top-10 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute top-16 right-10 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl animate-float-slow" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Heading, Scope & Quick Metrics (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0e6b38] text-xs sm:text-sm font-semibold shadow-2xs">
                  <Sparkles className="w-4 h-4 text-[#0e6b38]" />
                  <span>Proven Enterprise Track Record</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                  A Decade of High-Volume{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e6b38] to-emerald-600">
                    Delivery Milestones
                  </span>
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
                  Explore our landmark deployments across telecommunications, healthcare, banking, and public sector digitization.
                  Over 100 million records processed with strict cryptographic chain-of-custody and guaranteed SLAs.
                </p>

                {/* Quick Metrics Bar */}
                <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200">
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">100M+</div>
                    <div className="text-xs text-slate-500 font-medium">Records Keyed</div>
                  </div>
                  <div className="border-l border-slate-200 pl-4">
                    <div className="text-2xl sm:text-3xl font-black text-[#0e6b38] font-mono">99.8%</div>
                    <div className="text-xs text-slate-500 font-medium">Accuracy SLA</div>
                  </div>
                  <div className="border-l border-slate-200 pl-4">
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">12+ Yrs</div>
                    <div className="text-xs text-slate-500 font-medium">BPO History</div>
                  </div>
                  <div className="border-l border-slate-200 pl-4">
                    <div className="text-2xl sm:text-3xl font-black text-[#0e6b38] font-mono">Zero</div>
                    <div className="text-xs text-slate-500 font-medium">Data Leaks</div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate("/contact")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Request Case Study Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handlePortalRedirect}
                    className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer"
                  >
                    Operator Portal
                  </button>
                </div>
              </div>

              {/* Right Column: Portfolio Visual Card (5 cols) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden  bg-slate-950 group">
                  <img
                    src={portfolioHeroImg}
                    alt="Abdiva Infotech High-Volume Enterprise Milestone Deliveries"
                    className="w-full h-80 sm:h-96 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none" />

                  {/* Top-right floating badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Verified SLA Milestones</span>
                    </span>
                  </div>

                  {/* Bottom info banner */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
                      Enterprise Track Record
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      100% SLA Compliance &amp; Multi-State Deployments
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                      Sovereign BPO architecture trusted by telecom carriers and multi-specialty hospitals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3D Isometric Exploded Pipeline Stack */}
        <WorkflowIsometricPipeline3D
          onNavigate={onNavigate}
          handlePortalRedirect={handlePortalRedirect}
        />

        {/* Case Studies Section */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100 text-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Featured Enterprise Case Studies
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Real-world operational transformations powered by Abdiva Infotech&apos;s dual-operator supervision and sovereign infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {caseStudies.map((cs, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col justify-between"
                >
                  <div>
                    {/* Top Banner Image with Overlay */}
                    <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-100">
                      <img
                        src={cs.image}
                        alt={cs.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
                      <div className="absolute top-3.5 left-3.5">
                        <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-emerald-300 border border-white/20 shadow-xs">
                          CASE STUDY 0{idx + 1}
                        </span>
                      </div>
                      <div className="absolute top-3.5 right-3.5">
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-800 shadow-md">
                          {cs.client}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4 right-4 text-white">
                        <h3 className="text-lg sm:text-xl font-black text-white leading-snug drop-shadow-sm">
                          {cs.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {cs.desc}
                      </p>

                      <div className="grid grid-cols-2 gap-3 pt-1 font-mono text-xs">
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                          <div className="text-[10px] text-slate-500 font-sans">Monthly Volume</div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">{cs.volume}</div>
                        </div>
                        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                          <div className="text-[10px] text-[#0e6b38] font-sans">Key Outcome</div>
                          <div className="text-xs sm:text-sm font-bold text-[#0e6b38] mt-0.5">{cs.result}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span className="text-[#0e6b38]">Verified Enterprise Delivery</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0e6b38] group-hover:translate-x-1 transition-transform">
                      <span>Detailed Case Record</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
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
