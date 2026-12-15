import React from "react";
import projectOnlineDataImg from "../../../assets/project-online-data.jpg";
import projectTelecomDataImg from "../../../assets/project-telecom-data.jpg";
import projectOfflineDataImg from "../../../assets/project-offline-data.jpg";
import projectNonVoiceDataImg from "../../../assets/project-nonvoice-bpo.jpg";
import projectInternationalDataImg from "../../../assets/project-international-data.jpg";
import {
  FileSpreadsheet,
  FileCheck2,
  Scan,
  LifeBuoy,
  Briefcase,
  Check,
  ArrowRight,
} from "lucide-react";

export default function SolutionsBpoCatalog({ onNavigate }) {
  const catalog = [
    {
      icon: FileSpreadsheet,
      title: "Data Entry & Enrichment",
      tag: "Core Capability",
      image: projectOnlineDataImg,
      desc: "Alpha-numeric, tabular, and unformatted data keying with automated validation algorithms ensuring verified precision.",
      bullets: [
        "Catalog & inventory keying",
        "Financial receipts & ledger entry",
        "Address & database cleansing",
      ],
    },
    {
      icon: FileCheck2,
      title: "Form Processing",
      tag: "High Volume",
      image: projectTelecomDataImg,
      desc: "High-throughput transcription of application forms, survey responses, legal declarations, and registration files.",
      bullets: [
        "Patient registration forms",
        "Credit & loan applications",
        "Multi-language OCR cleanups",
      ],
    },
    {
      icon: Scan,
      title: "Document Scanning & OCR",
      tag: "Digitization",
      image: projectOfflineDataImg,
      desc: "Transform physical paper archives and messy scans into structured, searchable, and indexable digital assets.",
      bullets: [
        "Deskewing & edge enhancement",
        "Searchable PDF/A conversion",
        "Batch metadata indexing",
      ],
    },
    {
      icon: LifeBuoy,
      title: "Back Office Operations",
      tag: "Business Continuity",
      image: projectNonVoiceDataImg,
      desc: "Free your core executive team from repetitive operational tasks with our dedicated offshore and hybrid support units.",
      bullets: [
        "Email & ticket processing",
        "Discrepancy queue clearance",
        "Order verification & audit",
      ],
    },
    {
      icon: Briefcase,
      title: "Custom BPO Management",
      tag: "Enterprise Tier",
      image: projectInternationalDataImg,
      desc: "Turnkey operational squads trained on your proprietary software, adhering to your internal compliance standards.",
      bullets: [
        "Dedicated Team Leads & QA",
        "Custom shift schedules (24/7)",
        "Daily throughput analytics",
      ],
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-50/70 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#0e6b38] border border-emerald-200">
            Full Service Catalog
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Flexible Engagement Across Every Data Need
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            From single-batch document cleanups to permanent dedicated operations
            teams, we have the scale you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {catalog.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-2xl hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between group overflow-hidden text-left"
              >
                <div>
                  {/* Top Image Header */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-bold text-white bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 shadow-xs">
                        {item.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-[#0e6b38] flex items-center justify-center shadow-md">
                        <Icon className="w-5 h-5 stroke-[2]" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-3.5">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#0e6b38] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {item.desc}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-700 font-medium">
                      {item.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#0e6b38] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate("/contact")}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0e6b38] hover:bg-emerald-50/50 text-xs font-bold text-slate-700 hover:text-[#0e6b38] transition-colors cursor-pointer"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
