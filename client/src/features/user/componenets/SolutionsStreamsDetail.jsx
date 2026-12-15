import React, { useState } from "react";
import {
  FileText,
  Radio,
  CheckCircle2,
  ArrowRight,
  Shield,
  Stethoscope,
  Activity,
  Layers,
  Database,
  Lock,
} from "lucide-react";
import streamMedicalImg from "../../../assets/stream-medical.png";
import streamTelecomImg from "../../../assets/stream-telecom.png";

export default function SolutionsStreamsDetail({ handlePortalRedirect }) {
  const [activeTab, setActiveTab] = useState("medical");

  const medicalPoints = [
    {
      title: "Doctor Prescription Digitization",
      desc: "Capturing handwritten and scanned prescriptions with precise drug names, dosage amounts, frequencies, and duration.",
    },
    {
      title: "Clinical & Diagnostic Coding",
      desc: "Mapping clinical observations and patient diagnosis notes directly to structured format for insurance audit readiness.",
    },
    {
      title: "Dual-Pass Dosage Verification",
      desc: "Instant regex alerts whenever dosage numbers, units (mg, ml, mcg), or doctor signatures deviate from normal therapeutic ranges.",
    },
    {
      title: "HIPAA Compliant Data Handling",
      desc: "Memory-only session caching, encrypted transport, and de-identified patient identifiers during operator entry.",
    },
  ];

  const telecomPoints = [
    {
      title: "21-Point Subscriber Account Capture",
      desc: "Entering full subscriber profiles including plan tiers, billing cycles, SIM/eSIM serial numbers, and equipment details.",
    },
    {
      title: "Device & Price Plan Reconciliation",
      desc: "Automated real-time checks matching subscriber plan codes against carrier catalog matrices to eliminate billing disputes.",
    },
    {
      title: "Double-Blind Duplicate Suppression",
      desc: "Detecting previously processed scans or accidental re-submissions instantly before records are permanently written.",
    },
    {
      title: "Live Scan Sheet & Batch Tracking",
      desc: "Traceable batch identifiers connecting every digitized field back to the original scanned batch sheet for complete accountability.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#0e6b38] border border-emerald-200">
            Operational Streams
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            High-Volume Production Engines
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Explore how our specialized workflows handle high-volume data entry
            with zero tolerance for error.
          </p>

          {/* Stream Selector Buttons */}
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200/80 gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => setActiveTab("medical")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "medical"
                  ? "bg-white text-[#0e6b38] shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Clinical Healthcare Stream
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("telecom")}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "telecom"
                  ? "bg-white text-[#0e6b38] shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Telecom Subscriber Stream
            </button>
          </div>
        </div>

        {/* Tab Content 1: Medical */}
        {activeTab === "medical" && (
          <div className="bg-slate-50/70 border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white">
                <img
                  src={streamMedicalImg}
                  alt="Clinical Medical Digitization"
                  className="w-full h-72 sm:h-80 object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#0e6b38] border border-emerald-200 shadow-sm flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Clinical Records Stream</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/70 text-left text-xs text-emerald-950 font-medium">
                <strong>HIPAA Security:</strong> All patient identifiers are masked
                during operator keying and automatically encrypted using AES-256
                prior to transmission.
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-left">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Clinical Healthcare &amp; Medical Digitization
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Engineered specifically for clinics, healthcare networks, diagnostic
                  labs, and pharmaceutical research groups needing flawless digital
                  records from hand-written and scanned files.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {medicalPoints.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1.5"
                  >
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                      <span>{pt.title}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {pt.desc}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handlePortalRedirect}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <span>Launch Medical Workflow</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab Content 2: Telecom */}
        {activeTab === "telecom" && (
          <div className="bg-slate-50/70 border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white">
                <img
                  src={streamTelecomImg}
                  alt="Telecom Sales Automation"
                  className="w-full h-72 sm:h-80 object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#0e6b38] border border-emerald-200 shadow-sm flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Telecom Operations Stream</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/70 text-left text-xs text-emerald-950 font-medium">
                <strong>Instant Reconciliation:</strong> Tariff codes, equipment
                IMEIs, and plan matrices undergo continuous real-time cross-checking.
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-left">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Telecom Sales Automation &amp; Account Capture
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Tailored for telecom carriers, regional ISP distributors, and
                  customer acquisition networks handling high volumes of daily
                  onboarding scan sheets.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {telecomPoints.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1.5"
                  >
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                      <span>{pt.title}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {pt.desc}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handlePortalRedirect}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <span>Launch Telecom Workflow</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
