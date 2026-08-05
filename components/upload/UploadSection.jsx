"use client";

import { useState } from "react";
import UploadCard from "./UploadCard";
import AnalyzeButton from "../analysis/AnalyzeButton";

import { FileText, FileUser } from "lucide-react";

export default function UploadSection() {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);

  return (
    <section className="space-y-10">

      <div className="grid gap-8 lg:grid-cols-2">

        <UploadCard
          title="Job Description"
          description="Upload Job Description"
          icon={<FileText size={24} />}
          accept=".pdf"
          file={jd}
          setFile={setJd}
          color="violet"
        />

        <UploadCard
          title="Resume"
          description="Upload Resume"
          icon={<FileUser size={24} />}
          accept=".pdf"
          file={resume}
          setFile={setResume}
          color="blue"
        />

      </div>

      <AnalyzeButton
        resume={resume}
        jd={jd}
      />

    </section>
  );
}