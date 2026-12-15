import React from "react";
import streamMedicalImg from "../../../assets/stream-medical.png";
import streamTelecomImg from "../../../assets/stream-telecom.png";
import { Check, ArrowRight, Radio } from "lucide-react";

export default function SolutionsSection({ handlePortalRedirect }) {
  return (
    <section id="solutions" className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#0e6b38] border border-emerald-200/80">
            Our Solutions
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Two Specialized Operational Streams
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Engineered for complex, high-volume data entry with accuracy, speed,
            and complete operational control.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {/* Medical */}
          <div className="bg-white p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-stretch relative overflow-hidden group">
            <div className="w-full sm:w-44 h-48 sm:h-auto rounded-2xl overflow-hidden shrink-0 bg-slate-100 border border-slate-100">
              <img
                src={streamMedicalImg}
                alt="Clinical Medical Digitization"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#0e6b38] border border-emerald-200 flex items-center justify-center font-bold text-sm">
                  +
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Clinical Medical Digitization
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Digitize doctor prescriptions and clinical records with high
                  accuracy and structured output.
                </p>

                <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Prescription &amp; clinical record data entry</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Diagnosis, dosage &amp; unit capture</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Automated validations &amp; discrepancy checks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Audit-ready digital records</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={handlePortalRedirect}
                className="w-9 h-9 rounded-full bg-[#0e6b38] hover:bg-[#0b542c] text-white flex items-center justify-center self-end transition-transform hover:scale-110 cursor-pointer shadow-2xs active:scale-95"
                title="Open Medical Workflow"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Telecom */}
          <div className="bg-white p-4 sm:p-5  flex flex-col sm:flex-row gap-5 items-stretch relative overflow-hidden group">
            <div className="w-full sm:w-44 h-48 sm:h-auto rounded-2xl overflow-hidden shrink-0 bg-slate-100 border border-slate-100">
              <img
                src={streamTelecomImg}
                alt="Telecom Sales Automation"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#0e6b38] border border-emerald-200 flex items-center justify-center">
                  <Radio className="w-4 h-4 text-[#0e6b38]" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Telecom Sales Automation
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Full-scheme subscriber account management with 21-point data
                  capture and verification.
                </p>

                <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Subscriber profile &amp; plan details entry</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Device &amp; price plan validation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Real-time checks &amp; duplicate control</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                    <span>Live scan sheet &amp; batch tracking</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={handlePortalRedirect}
                className="w-9 h-9 rounded-full bg-[#0e6b38] hover:bg-[#0b542c] text-white flex items-center justify-center self-end transition-transform hover:scale-110 cursor-pointer shadow-2xs active:scale-95"
                title="Open Telecom Workflow"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
