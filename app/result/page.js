"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import ResumePreview from "@/components/result/ResumePreview";
import CircularProgress from "@/components/result/CircularProgress";
import ScoreCard from "@/components/result/ScoreCard";
import SummaryCard from "@/components/result/SummaryCard";
import SkillSection from "@/components/result/SkillSection";
import SuggestionCard from "@/components/result/SuggestionCard";
import SectionScores from "@/components/result/SectionScores";
import PriorityImprovement from "@/components/result/PriorityImprovement";
import KeywordAnalysis from "@/components/result/KeywordAnalysis";
import ResumeChecklist from "@/components/result/ResumeChecklist";
import generateReport from "@/utils/generateReport";
// import AIRewriteCard from "@/components/result/AIRewriteCard"; // Uncomment if used
import { Download, RotateCcw, Loader2 } from "lucide-react";

export default function ResultPage() {
  const router = useRouter();

  const [result, setResult] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true); // Added loading state

  useEffect(() => {
    try {
      const data = sessionStorage.getItem("analysis");
      const url = sessionStorage.getItem("resumeUrl");

      if (data) {
        setResult(JSON.parse(data));
      }
      if (url) {
        setResumeUrl(url);
      }
    } catch (error) {
      console.error("Failed to parse analysis data:", error);
    } finally {
      setIsLoading(false); // Stop loading regardless of success or failure
    }
  }, []);

  // Show a spinner while retrieving data from storage
  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-slate-500">
        <Loader2 className="animate-spin" size={32} />
        <p className="text-lg font-medium">Loading your report...</p>
      </div>
    );
  }

  // Show this ONLY if loading finished and no data was found
  if (!result) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">No Analysis Found</h2>
        <p className="text-slate-500">Please upload a resume to get started.</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-medium text-white transition hover:bg-violet-700"
        >
          <RotateCcw size={18} />
          Go to Upload
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Resume Analysis
            </h1>
            <p className="mt-2 text-slate-500">AI Powered ATS Report</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium transition hover:bg-slate-50"
            >
              <RotateCcw size={18} />
              Analyze Again
            </button>

            <button
              onClick={() => generateReport(result)}
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700"
            >
              <Download size={18} />
              Download Report
            </button>
          </div>
        </div>

        {/* Resume Preview + Score */}
        <div className="grid gap-6 xl:grid-cols-5">
          <div className="xl:col-span-3">
            <ResumePreview file={resumeUrl} />
          </div>

          <div className="space-y-6 xl:col-span-2">
            <CircularProgress
              score={result.atsScore}
              rating={result.overallRating}
            />

            <div className="grid grid-cols-2 gap-4">
              <ScoreCard
                title="Keyword Coverage"
                score={result.keywordCoverage}
              />
              <ScoreCard title="Grammar" score={result.grammarScore} />
              <ScoreCard title="Readability" score={result.readabilityScore} />
              <ScoreCard title="Format" score={result.formatScore} />
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-8">
          <SummaryCard summary={result.summary} />
        </div>

        {/* Skills */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SkillSection
            title="Matched Skills"
            skills={result.matchedSkills}
            color="bg-green-100 text-green-700"
          />
          <SkillSection
            title="Missing Skills"
            skills={result.missingSkills}
            color="bg-red-100 text-red-700"
          />
        </div>

        {/* Strength & Weakness */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <SkillSection
            title="Strengths"
            skills={result.strengths}
            color="bg-blue-100 text-blue-700"
          />
          <SkillSection
            title="Weaknesses"
            skills={result.weaknesses}
            color="bg-yellow-100 text-yellow-700"
          />
        </div>

        {/* Resume Section Analysis */}
        <div className="mt-8">
          <SectionScores feedback={result.sectionFeedback} />
        </div>

        {/* Priority Improvements */}
        <div className="mt-8">
          <PriorityImprovement improvements={result.priorityImprovements} />
        </div>

        {/* Keyword Analysis */}
        <div className="mt-8">
          <KeywordAnalysis
            matchedSkills={result.matchedSkills}
            missingSkills={result.missingSkills}
          />
        </div>

        {/* Resume Checklist */}
        <div className="mt-8">
          <ResumeChecklist checks={result.resumeChecks} />
        </div>

        {/* Suggestions */}
        <div className="mt-8">
          <SuggestionCard suggestions={result.suggestions} />
        </div>
      </div>
    </main>
  );
}