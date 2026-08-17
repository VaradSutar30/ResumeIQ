"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";

export default function AnalyzeButton({ resume, jd }) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [cooldown, setCooldown] = useState(0);

  // Cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  const handleAnalyze = async () => {
    setErrorMessage("");

    // Validate resume
    if (!resume) {
      setErrorMessage("Please upload a resume.");
      return;
    }

    // Validate job description
    if (!jd) {
      setErrorMessage("Please provide a Job Description.");
      return;
    }

    setLoading(true);

    try {
      // Create FormData
      const formData = new FormData();

      // Backend expects "file"
      formData.append("file", resume);

      // Backend expects "jd"
      formData.append("jd", jd);

      console.log("Sending resume:", {
        name: resume.name,
        type: resume.type,
        size: resume.size,
      });

      console.log("Job description:", jd);

      // Call API
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      // Handle rate limit
      if (response.status === 429) {
        setCooldown(30);

        throw new Error(
          "We are receiving too many requests right now. Please wait 30 seconds before trying again."
        );
      }

      // Handle API errors
      if (!response.ok) {
        let errorData = {};

        try {
          errorData = await response.json();
        } catch {
          errorData = {
            message: `Server error: ${response.status}`,
          };
        }

        console.error(
          `API Error (${response.status} ${response.statusText}):`,
          errorData
        );

        throw new Error(
          errorData?.details ||
            errorData?.message ||
            errorData?.error?.message ||
            `API Error: ${response.status}`
        );
      }

      // Parse successful response
      const data = await response.json();

      console.log("Analysis response:", data);

      // Check API response
      if (!data.success) {
        throw new Error(
          data.message || "Analysis failed."
        );
      }

      // Save analysis result
      sessionStorage.setItem(
        "analysis",
        JSON.stringify(data.data)
      );

      // ------------------------------------------------
      // Save PDF for Resume Preview
      // ------------------------------------------------
      if (resume instanceof File) {
        const reader = new FileReader();

        reader.onload = () => {
          sessionStorage.setItem(
            "resumeUrl",
            reader.result
          );

          // Navigate only after PDF is stored
          router.push("/result");
        };

        reader.onerror = () => {
          throw new Error(
            "Failed to prepare resume preview."
          );
        };

        reader.readAsDataURL(resume);
      } else {
        // If resume is not a File, still go to result
        router.push("/result");
      }
    } catch (error) {
      console.error("Caught Error:", error);

      setErrorMessage(
        error?.message ||
          "Failed to analyze the resume. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const isButtonDisabled =
    loading || cooldown > 0;

  return (
    <div className="flex flex-col items-center pt-8 gap-4">
      {/* Error Message */}
      {errorMessage && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded-lg max-w-md text-sm text-center">
          <AlertCircle
            size={18}
            className="shrink-0"
          />

          <p>{errorMessage}</p>
        </div>
      )}

      {/* Analyze Button */}
      <button
        type="button"
        onClick={handleAnalyze}
        disabled={isButtonDisabled}
        className="rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <Loader2
              className="animate-spin"
              size={18}
            />
            Analyzing...
          </span>
        ) : cooldown > 0 ? (
          <span className="flex items-center gap-2">
            Please wait {cooldown}s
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