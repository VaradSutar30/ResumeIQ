"use client";

import { useRef } from "react";
import { UploadCloud } from "lucide-react";
import UploadButton from "./UploadButton";

export default function UploadArea({
  file,
  setFile,
  accept = ".pdf",
}) {
  const inputRef = useRef(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
  };

  return (
    <>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files[0]);
        }}
        className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-10 text-center"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100">
          <UploadCloud
            size={30}
            className="text-violet-600"
          />
        </div>

        <h3 className="mt-5 text-lg font-semibold">
          Drag & Drop your file
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          or click below to browse
        </p>

        <div className="mt-6">
          <UploadButton
            onClick={() => inputRef.current.click()}
          />
        </div>

        <input
          ref={inputRef}
          hidden
          type="file"
          accept={accept}
          onChange={(e) => handleFile(e.target.files[0])}
        />

        <p className="mt-5 text-xs text-gray-400">
          PDF only • Max 10MB
        </p>
      </div>

      {file && (
        <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
          <p className="font-medium text-green-700">
            {file.name}
          </p>

          <p className="text-sm text-gray-500">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
      )}
    </>
  );
}