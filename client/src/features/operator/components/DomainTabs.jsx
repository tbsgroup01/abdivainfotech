import React, { useState, useRef, useEffect } from "react";
import SessionTimer, { TypingSpeedCounter } from "./SessionTimer";
import WorkTab from "./medical/WorkTab";
import FileTable from "./FileTable";
import DownloadReport from "./DownloadReport";
import TodaysReport from "./TodaysReport";
import { useElementHeight } from "../hooks/useElementHeight";
import { Search, Download, Database, FileText, Radio } from "lucide-react";

export default function DomainTabs({
  domain = "medical",
  admin = "no",
  records = [],
  onSaveRecord,
  onDeleteRecord,
  onUpdateRecord,
  duplicateReportEnabled = false,
  jumbleUpReports = false,
  userId,
  imageSrc,
  imageName,
  documentUrl = "",
  onOpenImageModal,
  onImageSelect,
  uploadVersion = 0,
  stickyTop = 0,
}) {
  const [activeView, setActiveView] = useState("work");
  const [currentRecordNo, setCurrentRecordNo] = useState("1");
  const [batchSavedRecordNos, setBatchSavedRecordNos] = useState([]);
  const prevUploadVersionRef = useRef(uploadVersion);
  const primaryBarRef = useRef(null);
  const primaryBarHeight = useElementHeight(primaryBarRef, 0);
  const WorkIcon = domain === "telecom" ? Radio : FileText;

  useEffect(() => {
    if (uploadVersion > 0 && prevUploadVersionRef.current !== uploadVersion) {
      prevUploadVersionRef.current = uploadVersion;
      setCurrentRecordNo("1");
      setBatchSavedRecordNos([]);
    }
  }, [uploadVersion]);

  return (
    <div className="space-y-0">
      {/* 1. Primary Navigation Tabs + Typing Speed & Session Timer (Sticky under navbar) */}
      <div
        ref={primaryBarRef}
        style={{ top: `${stickyTop}px` }}
        className={`sticky z-30 bg-[#f1f5f9] pt-1 pb-1.5 -mx-3 px-3 sm:-mx-6 sm:px-6 flex items-center justify-between gap-2.5 flex-wrap ${
          activeView !== "work" ? "border-b border-slate-200/80 shadow-[0_6px_12px_-10px_rgba(15,23,42,0.18)] mb-1.5" : ""
        }`}
      >
        <div className="inline-flex items-center p-0.5 bg-slate-100/90 rounded-xl border border-slate-200/90 shadow-2xs whitespace-nowrap min-w-max">
          <button
            type="button"
            onClick={() => setActiveView("work")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
              activeView === "work"
                ? "bg-[#0e6b38] text-white shadow-xs font-bold scale-[1.02]"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <WorkIcon className="w-3.5 h-3.5" />
            <span>Work Tab</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView("search")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
              activeView === "search"
                ? "bg-[#0e6b38] text-white shadow-xs font-bold scale-[1.02]"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Records</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView("download")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
              activeView === "download"
                ? "bg-[#0e6b38] text-white shadow-xs font-bold scale-[1.02]"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView("backup")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
              activeView === "backup"
                ? "bg-[#0e6b38] text-white shadow-xs font-bold scale-[1.02]"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Backup</span>
          </button>
        </div>

        <SessionTimer className="ml-auto">
          <TypingSpeedCounter compact className="border-r border-slate-200 pr-2 sm:pr-3" />
        </SessionTimer>
      </div>

      {/* 2. Content View with smooth fade-in animation */}
      <div key={activeView} className="animate-tab-fade">
        {activeView === "work" && (
          <WorkTab
            domain={domain}
            records={records}
            onSaveRecord={onSaveRecord}
            duplicateReportEnabled={duplicateReportEnabled}
            jumbleUpReports={jumbleUpReports}
            userId={userId}
            imageSrc={imageSrc}
            imageName={imageName}
            documentUrl={documentUrl}
            onOpenImageModal={onOpenImageModal}
            onImageSelect={onImageSelect}
            uploadVersion={uploadVersion}
            persistedRecordNo={currentRecordNo}
            onRecordNoChange={setCurrentRecordNo}
            batchSavedRecordNos={batchSavedRecordNos}
            onBatchRecordSaved={(savedRecNo, nextRecNo) => {
              setBatchSavedRecordNos((prev) => [...prev, savedRecNo]);
              setCurrentRecordNo(nextRecNo);
            }}
            stickyTop={stickyTop + primaryBarHeight}
          />
        )}

        {activeView === "search" && (
          <FileTable
            level={domain}
            admin={admin}
            records={records}
            onDeleteRecord={onDeleteRecord}
            onUpdateRecord={onUpdateRecord}
            jumbleUpReports={jumbleUpReports}
            duplicateReports={duplicateReportEnabled}
          />
        )}

        {activeView === "download" && (
          <DownloadReport level={domain} records={records} />
        )}

        {activeView === "backup" && (
          <TodaysReport level={domain} records={records} />
        )}
      </div>
    </div>
  );
}
