"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";

export default function AnalyzeButton({ resume, jd }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(""); // New state to handle errors gracefully

  const handleAnalyze = async () => {
    // Clear any previous errors when the user tries again
    setErrorMessage("");

    if (!resume || !jd) {
      setErrorMessage("Please upload both a Resume and a Job Description.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("jd", jd);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let errorData;
        
        // Safely try to parse JSON, fallback if the server returns HTML (e.g., 500 error)
        try {
          errorData = await response.json();
        } catch (parseError) {
          errorData = { message: `Server error: ${response.status}` };
        }
        
        // Check specifically for Rate Limit / Quota errors (HTTP 429)
        if (response.status === 429) {
           throw new Error("We are receiving too many requests right now. Please wait 30 seconds and try again.");
        }

        console.error(`API Error (${response.status} ${response.statusText}):`, errorData);
        throw new Error(errorData.error?.message || errorData.message || "An error occurred during analysis.");
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Analysis failed.");
      }

      // Save analysis result
      sessionStorage.setItem("analysis", JSON.stringify(data.data));

      // Save resume preview URL
      const resumeUrl = URL.createObjectURL(resume);
      sessionStorage.setItem("resumeUrl", resumeUrl);

      router.push("/result");
    } catch (error) {
      console.error("Caught Error:", error);
      // Set the error message in the UI instead of using alert()
      setErrorMessage(error.message); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center pt-8 gap-4">
      {/* Error Message UI */}
      {errorMessage && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded-lg max-w-md text-sm text-center">
          <AlertCircle size={18} className="shrink-0" />
          <p>{errorMessage}</p>
        </div>
      )}

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <Loader2 className="animate-spin" size={18} />
            Analyzing...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Sparkles size={18} />
            Analyze Resume
          </span>
        )}
      </button>
    </div>
  );
}