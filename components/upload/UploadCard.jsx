"use client";

import UploadArea from "./UploadArea";

export default function UploadCard({
  title,
  description,
  icon,
  accept,
  file,
  setFile,
}) {
  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-4">
        <div className="rounded-2xl bg-violet-100 p-4 text-violet-600">
          {icon}
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            {title}
          </h2>

          <p className="text-gray-500">
            {description}
          </p>
        </div>
      </div>

      <UploadArea
        file={file}
        setFile={setFile}
        accept={accept}
      />
    </div>
  );
}