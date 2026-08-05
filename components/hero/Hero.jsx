"use client";

import {
  Sparkles,
  FileSearch,
  ShieldCheck,
  BrainCircuit,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20">
      {/* Background Blur */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-200/40 blur-3xl" />

      {/* Floating Icons */}
      <div className="absolute left-20 top-28 hidden lg:flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xl border border-gray-100 rotate-[-12deg]">
        <FileSearch className="text-violet-600" size={28} />
      </div>

      <div className="absolute right-24 top-32 hidden lg:flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xl border border-gray-100 rotate-[10deg]">
        <BrainCircuit className="text-blue-600" size={28} />
      </div>

      <div className="absolute left-36 bottom-8 hidden lg:flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xl border border-gray-100 rotate-[15deg]">
        <ShieldCheck className="text-emerald-500" size={28} />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-5 py-2 text-sm font-semibold text-violet-700">
          <Sparkles size={16} />
          AI Powered Resume Analysis
        </div>

        {/* Heading */}
        <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight text-gray-900">
          Analyze Your Resume
          <br />
          <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-500 bg-clip-text text-transparent">
            Get Hired Faster
          </span>
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-gray-500">
          Upload your resume and the job description to receive an ATS score,
          missing keywords, skill gap analysis, and AI-powered suggestions to
          improve your chances of landing interviews.
        </p>
      </div>
    </section>
  );
}