import React, { useState } from "react";
import Navbar from "../componenets/Navbar";
import PageBreadcrumbBanner from "../componenets/PageBreadcrumbBanner";
import Footer from "../componenets/Footer";
import CtaSection from "../componenets/CtaSection";
import projectOnlineDataImg from "../../../assets/project-online-data.jpg";
import projectOfflineDataImg from "../../../assets/project-offline-data.jpg";
import projectMedicalDataImg from "../../../assets/project-medical-data.jpg";
import projectTelecomDataImg from "../../../assets/project-telecom-data.jpg";
import projectInternationalDataImg from "../../../assets/project-international-data.jpg";
import projectExcelDataImg from "../../../assets/project-excel-processing.jpg";
import projectNonVoiceDataImg from "../../../assets/project-nonvoice-bpo.jpg";
import dataEntryHeroImg from "../../../assets/data-entry-hero.jpg";
import {
  FileText,
  Wifi,
  WifiOff,
  Stethoscope,
  Radio,
  Globe2,
  FileSpreadsheet,
  Headphones,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  Layers,
  Database,
  Search,
} from "lucide-react";

export default function DataEntryProjectsPage({ currentUser, onNavigate, onLogout }) {
  const [activeProject, setActiveProject] = useState(0);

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

  const projectCategories = [
    {
      id: 0,
      title: "Online Data Entry Projects",
      short: "Online Data Entry",
      icon: Wifi,
      tag: "Cloud Native",
      image: projectOnlineDataImg,
      volume: "50,000+ fields / day",
      accuracy: "99.9% Verified",
      turnaround: "< 2 Hours SLA",
      summary: "Real-time keying into client web portals, cloud databases, CRM systems, and enterprise web ERPs with continuous keystroke encryption.",
      scope: [
        "Web CMS product cataloging & inventory uploads",
        "CRM contact & lead record synchronization (Salesforce, HubSpot)",
        "Real-time order booking & eCommerce SKU processing",
        "Multi-operator cloud portal batch submission",
      ],
      methodology: "Dual-operator live keying into volatile memory buffers with sub-50ms keystroke synchronization to client endpoints.",
    },
    {
      id: 1,
      title: "Offline Data Entry Projects",
      short: "Offline Data Entry",
      icon: WifiOff,
      tag: "Air-Gapped Batch",
      image: projectOfflineDataImg,
      volume: "100,000+ lines / day",
      accuracy: "99.8% Guaranteed",
      turnaround: "< 4 Hours SLA",
      summary: "Air-gapped batch entry from scanned raw images, printed physical slips, and handwritten receipts into structured tabular formats.",
      scope: [
        "Handwritten physical coupon & feedback slip digitization",
        "Legacy ledger book & voucher keying into spreadsheets",
        "Municipal and government census record indexing",
        "Offline database compilation with zero external connectivity",
      ],
      methodology: "Isolated offline workstations with encrypted USB token dispatch and automated checksum hash verification upon batch completion.",
    },
    {
      id: 2,
      title: "Medical Data Entry Projects",
      short: "Medical Data Entry",
      icon: Stethoscope,
      tag: "HIPAA Compliant",
      image: projectMedicalDataImg,
      volume: "25,000+ patient charts / mo",
      accuracy: "99.98% Defect-Free",
      turnaround: "< 3 Hours SLA",
      summary: "Double-blind prescription digitization, patient chart indexing, medical billing, and insurance claim processing under strict HIPAA guidelines.",
      scope: [
        "Physician prescription & dosage transcription",
        "CMS-1500 & UB-04 health insurance claim digitization",
        "ICD-10 & CPT clinical code cross-validation",
        "Patient medical history & lab diagnostic reports",
      ],
      methodology: "Jumbled field queue decoupling PII from medical diagnoses. Operators key isolated micro-fields in volatile RAM sandboxes.",
    },
    {
      id: 3,
      title: "Telecom Data Entry Projects",
      short: "Telecom Data Entry",
      icon: Radio,
      tag: "Tier-1 Carrier Standard",
      image: projectTelecomDataImg,
      volume: "1,200,000+ CAF / mo",
      accuracy: "99.9% Audit Pass",
      turnaround: "< 4 Hours SLA",
      summary: "High-volume customer acquisition form (CAF) verification, SIM card activation keying, and 21-point subscriber KYC checks.",
      scope: [
        "Customer Acquisition Form (CAF) physical & eKYC verification",
        "Identity proof (Aadhaar / Voter ID / Passport) alignment & OCR match",
        "Subscriber address & biometric documentation audit",
        "21-point carrier compliance checklist certification",
      ],
      methodology: "Dedicated carrier-pod workstations with automated optical alignment, edge deskewing, and supervisor signoff before carrier portal push.",
    },
    {
      id: 4,
      title: "International Data Entry Projects",
      short: "International Data Entry",
      icon: Globe2,
      tag: "Global Multi-Currency",
      image: projectInternationalDataImg,
      volume: "Multi-Language Support",
      accuracy: "99.8% Standard",
      turnaround: "Flexible Time-Zone SLA",
      summary: "Cross-border logistics manifests, international commercial invoices, multi-currency accounting, and multilingual document extraction.",
      scope: [
        "International airway bills (AWB) & customs declaration entry",
        "Cross-border supplier invoices & freight bill of ladings",
        "Multilingual European & Asian language document indexing",
        "Global timezone coverage (US, UK, EMEA, APAC shifts)",
      ],
      methodology: "24/7 round-the-clock rotational shifts with dedicated English-fluent and bilingual operators working on dedicated VPN perimeters.",
    },
    {
      id: 5,
      title: "Excel and PDF Data Processing",
      short: "Excel & PDF Processing",
      icon: FileSpreadsheet,
      tag: "Tabular & Macro Auto",
      image: projectExcelDataImg,
      volume: "500,000+ rows / day",
      accuracy: "100% Formula Integrity",
      turnaround: "Same-Day Delivery",
      summary: "Complex table extraction from unstructured scanned PDFs into structured Microsoft Excel, Google Sheets, CSV, and relational SQL formats.",
      scope: [
        "Unsearchable PDF bank statement extraction & reconciliation",
        "Spreadsheet cleanup, deduplication, and syntax formatting",
        "VLOOKUP / XLOOKUP relational formula data alignment",
        "Automated macro-driven validation and format conversion",
      ],
      methodology: "Hybrid optical table border detection combined with human supervisory cell-by-cell mathematical audit checks.",
    },
    {
      id: 6,
      title: "Non-Voice BPO Projects",
      short: "Non-Voice BPO",
      icon: Headphones,
      tag: "Managed Operations",
      image: projectNonVoiceDataImg,
      volume: "Dedicated Teams (10-200 Seats)",
      accuracy: "99.9% Contractual SLA",
      turnaround: "24/7 Continuity",
      summary: "Comprehensive back-office support including email ticketing, order fulfillment, content moderation, and exception resolution.",
      scope: [
        "Enterprise customer support email & ticket queue processing",
        "Catalog content review, tag moderation & image classification",
        "Warranty registration, rebate verification & refund audits",
        "Dedicated supervised pods with dedicated team leads & QA managers",
      ],
      methodology: "Turnkey managed operations pods equipped with biometric access, dual fiber lines, power backups, and daily performance dashboards.",
    },
  ];

  const current = projectCategories[activeProject];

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
          title="Data Entry Projects"
          subtitle="Enterprise Online, Offline, Medical, Telecom & Non-Voice BPO Projects with Guaranteed SLAs"
          currentPage="Data Entry Projects"
        />
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-slate-50/40 pt-12 sm:pt-20 pb-16 sm:pb-20 border-b border-slate-100 text-left">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none -z-10">
            <div className="absolute -top-10 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute top-16 right-10 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl animate-float-slow" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Heading, Scope & Action CTA (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0e6b38] text-xs sm:text-sm font-semibold shadow-2xs">
                    <Sparkles className="w-4 h-4 text-[#0e6b38]" />
                    <span>Abdiva Infotech Project Catalog</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                    <span>Commercial B2B Projects Only &bull; Not a Job Provider</span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                  Enterprise{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e6b38] to-emerald-600">
                    Data Entry Projects
                  </span>{" "}
                  &amp; Back-Office Operations
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
                  Discover our comprehensive portfolio of specialized data entry and non-voice BPO projects.
                  From high-volume offline document conversion to mission-critical healthcare and telecom workflows,
                  we deliver zero-defect results backed by strict SLA guarantees.
                </p>

                {/* 4 Feature Checklist Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>Double-Key Blind Verification</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>AI-Powered OCR Pre-Alignment</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>Tier-3 Sovereign Secure Facility</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>99.8% Accuracy or Re-key Guarantee</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={handlePortalRedirect}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Access Operator Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate("/contact")}
                    className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer"
                  >
                    Inquire For Custom Project
                  </button>
                </div>
              </div>

              {/* Right Column: Data Entry Hero Visual Card (5 cols) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 group">
                  <img
                    src={dataEntryHeroImg}
                    alt="Abdiva Infotech High-Volume Enterprise Data Processing Desk"
                    className="w-full h-80 sm:h-96 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none" />

                  {/* Top-right floating badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>7 Active Streams</span>
                    </span>
                  </div>

                  {/* Bottom info banner */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
                      High-Volume Production Desk
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      High-Accuracy Dual-Key Processing &amp; OCR Pipelines
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                      Medical claim indexing, telecom KYC verification, and tabular spreadsheet automation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Categories Filter & Deep Dive Section */}
        <section className="py-16 sm:py-20 bg-slate-50/60 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Filter Pills */}
            <div className="text-center space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Explore All 7 Specialized Project Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
                Click any project category below to inspect its operational scope, accuracy benchmark, and production methodology.
              </p>

              <div className="pt-3 flex flex-wrap justify-center gap-2.5">
                {projectCategories.map((proj, idx) => {
                  const Icon = proj.icon;
                  const isActive = activeProject === idx;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveProject(idx)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${isActive
                          ? "bg-[#0e6b38] text-white border-emerald-500 shadow-md shadow-emerald-600/20 scale-[1.02]"
                          : "bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50"
                        }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-[#0e6b38]"}`} />
                      <span>{proj.short}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Project Detailed Feature Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl text-left space-y-8">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-[#0e6b38] border border-emerald-200 flex items-center justify-center shrink-0 shadow-xs">
                    {React.createElement(current.icon, { className: "w-8 h-8 stroke-[2.2]" })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold text-[#0e6b38] uppercase tracking-wider">
                        CATEGORY {current.id + 1} OF 7
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {current.tag}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate("/contact")}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>Request Proposal for this Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Split Content: Left Image & Metrics, Right Scope & Narrative */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: High Quality Project Image & Metrics */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200/90 group h-64 sm:h-72 w-full bg-slate-100">
                    <img
                      src={current.image}
                      alt={current.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#0e6b38] text-white shadow-md">
                        {current.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold block">
                        Live Operations Pod
                      </span>
                      <h4 className="text-sm font-extrabold text-white truncate">
                        {current.title}
                      </h4>
                    </div>
                  </div>

                  {/* Performance Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2.5 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <div className="text-[10px] text-slate-500 font-sans">Capacity</div>
                      <div className="text-xs sm:text-sm font-black text-slate-900 mt-0.5 truncate">{current.volume}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <div className="text-[10px] text-slate-500 font-sans">Accuracy</div>
                      <div className="text-xs sm:text-sm font-black text-[#0e6b38] mt-0.5">{current.accuracy}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <div className="text-[10px] text-slate-500 font-sans">SLA</div>
                      <div className="text-xs sm:text-sm font-black text-slate-900 mt-0.5">{current.turnaround}</div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Narrative, Deliverables & Methodology */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Summary */}
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                    {current.summary}
                  </p>

                  {/* Scope of Work Checklist */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Typical Project Deliverables &amp; Scope
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {current.scope.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/80 border border-slate-200/80"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-700 font-medium leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Methodology Callout */}
                  <div className="p-4.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#0e6b38] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-[#0e6b38] uppercase tracking-wider block">
                        Execution Methodology &amp; Quality Control
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed font-normal">
                        {current.methodology}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7 Projects Quick Overview Grid */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                All Data Entry Project Streams at a Glance
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Turnkey operational readiness with scalable operator seats, ISO-grade audits, and redundant facility continuity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectCategories.map((proj, idx) => {
                const Icon = proj.icon;
                const isCurrent = activeProject === idx;
                return (
                  <div
                    key={proj.id}
                    onClick={() => {
                      setActiveProject(idx);
                      window.scrollTo({ top: 460, behavior: "smooth" });
                    }}
                    className={`rounded-3xl border bg-white hover:border-emerald-400 hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between group ${isCurrent ? "border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg" : "border-slate-200"
                      }`}
                  >
                    <div>
                      {/* Image Thumbnail with Overlay Pill & Category Icon */}
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                        <div className="absolute top-3 right-3">
                          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white border border-white/20 shadow-xs">
                            {proj.tag}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-[#0e6b38] group-hover:bg-[#0e6b38] group-hover:text-white transition-all flex items-center justify-center shadow-md">
                            <Icon className="w-5 h-5 stroke-[2]" />
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 space-y-2.5">
                        {/* Author/Provider Line Matching User Reference */}
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                          <div className="w-4 h-4 rounded-full bg-emerald-100 text-[#0e6b38] flex items-center justify-center font-bold text-[9px]">
                            A
                          </div>
                          <span>By <strong className="text-slate-700">Abdiva Infotech</strong></span>
                          <span className="text-slate-300">•</span>
                          <span className="text-[#0e6b38] font-semibold">{proj.short}</span>
                        </div>

                        <h4 className="text-base font-extrabold text-slate-900 group-hover:text-[#0e6b38] transition-colors leading-snug">
                          {proj.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {proj.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
                        {proj.accuracy}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#0e6b38] group-hover:translate-x-1 transition-transform">
                        <span>View Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Consultation CTA */}
        <CtaSection
          onNavigate={onNavigate}
          handlePortalRedirect={handlePortalRedirect}
        />
      </main>

      <Footer />
    </div>
  );
}
