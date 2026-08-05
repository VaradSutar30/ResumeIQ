"use client";

import {
  Brain,
  BadgeCheck,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "ATS Score",
    description:
      "Receive an instant ATS compatibility score with detailed feedback to improve your chances of getting shortlisted.",
    icon: <BadgeCheck size={28} />,
    color: "from-violet-500 to-indigo-600",
  },
  {
    title: "AI Insights",
    description:
      "Our AI reviews every section of your resume and provides personalized recommendations for improvement.",
    icon: <Brain size={28} />,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Keyword Match",
    description:
      "Compare your resume with the job description and discover missing keywords and required skills.",
    icon: <SearchCheck size={28} />,
    color: "from-pink-500 to-orange-500",
  },
  {
    title: "Secure & Private",
    description:
      "Your resume is encrypted, never shared, and securely processed with complete privacy.",
    icon: <ShieldCheck size={28} />,
    color: "from-emerald-500 to-green-600",
  },
];

export default function Features() {
  return (
    <section className="py-24">
      <div className="text-center">

        <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
          Why Choose Us
        </span>

        <h2 className="mt-5 text-4xl font-black text-gray-900">
          Everything You Need
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
          Powerful AI tools that help optimize your resume, improve ATS
          compatibility, and maximize your interview opportunities.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            {...feature}
          />
        ))}
      </div>
    </section>
  );
}