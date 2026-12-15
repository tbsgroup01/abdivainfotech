import React from "react";
import { UploadCloud, FileText, CheckSquare, Database } from "lucide-react";

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
    >
      <div className="bg-[#093d22] text-white py-10 sm:py-14 px-5 sm:px-10 rounded-[28px] sm:rounded-[36px] shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-transparent to-emerald-900/60 pointer-events-none" />

        <div className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Simple Operational Workflow
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200/90 font-medium">
              From document upload to verified digital record in just a few
              steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-center">
            <div className="flex flex-col items-center text-center space-y-2.5 relative">
              <div className="w-12 h-12 rounded-full bg-white text-[#0e6b38] flex items-center justify-center shadow-md">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-300">01</div>
              <div className="font-bold text-sm text-white">Upload Document</div>
              <div className="text-[11px] text-emerald-200/80">
                (Prescription / Telecom)
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-2.5 relative">
              <div className="w-12 h-12 rounded-full bg-white text-[#0e6b38] flex items-center justify-center shadow-md">
                <FileText className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-300">02</div>
              <div className="font-bold text-sm text-white">Data Entry</div>
              <div className="text-[11px] text-emerald-200/80">
                (Structured &amp; Validated)
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-2.5 relative">
              <div className="w-12 h-12 rounded-full bg-white text-[#0e6b38] flex items-center justify-center shadow-md">
                <CheckSquare className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-300">03</div>
              <div className="font-bold text-sm text-white">Quality Check</div>
              <div className="text-[11px] text-emerald-200/80">
                (Auto + Manual QA)
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-2.5 relative">
              <div className="w-12 h-12 rounded-full bg-white text-[#0e6b38] flex items-center justify-center shadow-md">
                <Database className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-300">04</div>
              <div className="font-bold text-sm text-white">
                Verified Records
              </div>
              <div className="text-[11px] text-emerald-200/80">
                (Secure &amp; Reported)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
