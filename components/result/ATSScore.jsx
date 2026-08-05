"use client";

export default function ATSScore({ score }) {
  const color =
    score >= 80
      ? "text-green-600 border-green-500"
      : score >= 60
      ? "text-yellow-600 border-yellow-500"
      : "text-red-600 border-red-500";

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm border">
      <h2 className="text-xl font-bold text-gray-900">
        ATS Score
      </h2>

      <div className="mt-8 flex justify-center">
        <div
          className={`flex h-44 w-44 items-center justify-center rounded-full border-[12px] ${color}`}
        >
          <span className="text-5xl font-black">
            {score}%
          </span>
        </div>
      </div>
    </div>
  );
}