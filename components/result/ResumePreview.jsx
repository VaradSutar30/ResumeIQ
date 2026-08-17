"use client";

import { useEffect, useState } from "react";
import { FileText, Loader2 } from "lucide-react";

export default function ResumePreview({ file }) {
  const [pdfUrl, setPdfUrl] = useState("");

  useEffect(() => {
    if (!file) {
      setPdfUrl("");
      return;
    }

    // If the stored value is already a data URL
    if (file.startsWith("data:application/pdf")) {
      setPdfUrl(file);
      return;
    }

    // Backward compatibility for old blob URLs
    if (file.startsWith("blob:")) {
      setPdfUrl(file);
      return;
    }

    setPdfUrl(file);
  }, [file]);

  if (!file) {
    return (
      <div className="flex h-[700px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
        <div className="text-center text-slate-500">
          <FileText
            size={48}
            className="mx-auto mb-3"
          />
          <p className="font-medium">
            Resume preview unavailable
          </p>
        </div>
      </div>
    );
  }

  if (!pdfUrl) {
    return (
      <div className="flex h-[700px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
        <Loader2
          className="animate-spin text-violet-600"
          size={32}
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Resume Preview
        </h2>
      </div>

      <iframe
        src={pdfUrl}
        className="h-[700px] w-full"
        title="Resume Preview"
      />
    </div>
  );
}