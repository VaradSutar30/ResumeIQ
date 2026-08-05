"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc =
  `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function ResumePreview({ file }) {
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);

  return (
    <div className="rounded-3xl border bg-white shadow-sm">

      <div className="flex items-center justify-between border-b p-5">

        <h2 className="text-xl font-bold">
          Resume Preview
        </h2>

        <div className="flex items-center gap-3">

          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border p-2 disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>

          <span>
            {page} / {pages || 1}
          </span>

          <button
            disabled={page === pages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border p-2 disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>

        </div>

      </div>

      <div className="flex justify-center overflow-auto bg-gray-100 p-6">

        <Document
          file={file}
          onLoadSuccess={({ numPages }) => setPages(numPages)}
        >
          <Page
            pageNumber={page}
            width={450}
          />
        </Document>

      </div>

    </div>
  );
}