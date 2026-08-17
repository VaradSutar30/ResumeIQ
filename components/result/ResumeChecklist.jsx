"use client";

import { CheckCircle2, XCircle } from "lucide-react";

export default function ResumeChecklist({ checks }) {
  // Defensive check: If checks is undefined, don't break the UI
  if (!checks || checks.length === 0) return null;

  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-2xl font-bold">
        Resume Formatting Analysis
      </h2>

      <div className="space-y-5">
        {checks?.map((item, index) => (
          <div
            // Fix: Using index ensures keys are always 100% unique
            key={index}
            className="flex items-center justify-between rounded-xl border p-4"
          >


            <div className="flex items-center gap-3">



              {item.status ? (

                <CheckCircle2
                  className="text-green-500"
                  size={22}
                />
              ) : (
                <XCircle
                  className="text-red-500"
                  size={22}
                />
              )}

              <span className="font-medium">
                {item.title || "Formatting Check"}
              </span>
            </div>



            <span
              className={`rounded-full px-3 py-1 text-sm ${
                item.status
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {item.status ? "Good" : "Needs Fix"}
            </span>

          </div>


        ))}

      </div>
      
    </div>
  );
}