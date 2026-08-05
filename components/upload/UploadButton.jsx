"use client";

export default function UploadButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-semibold text-white transition hover:scale-105"
    >
      Browse Files
    </button>
  );
}