"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function AIRewriteCard() {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");

  const improveResume = async () => {
    setLoading(true);

    try {
      const analysis = JSON.parse(
        sessionStorage.getItem("analysis")
      );

      const response = await fetch("/api/rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summary: analysis.summary,
        }),
      });

      const data = await response.json();

      setText(data.rewritten);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <h2 className="text-2xl font-bold">
          AI Resume Rewrite
        </h2>

        <button
          onClick={improveResume}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-white"
        >
          <Sparkles size={18} />

          {loading ? "Generating..." : "Rewrite"}
        </button>

      </div>

      <div className="mt-8 rounded-xl bg-slate-50 p-6">

        {text || "Click Rewrite to generate an improved summary."}

      </div>

    </div>
  );
}