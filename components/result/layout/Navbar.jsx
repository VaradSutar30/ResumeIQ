"use client";

import Image from "next/image";
import { FileText } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-lg shadow-violet-200">
            <FileText size={22} />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight">
            <span className="text-gray-900">Resume</span>
            <span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent">
              Analyzer
            </span>
          </h1>
        </div>

        {/* Right Profile */}
        <button className="group flex items-center gap-3 rounded-full border border-gray-200 bg-white p-1 shadow-sm transition hover:shadow-lg">
          <Image
            src="/avatar.png"
            alt="Profile"
            width={46}
            height={46}
            className="rounded-full object-cover"
          />
        </button>
      </div>
    </header>
  );
}