"use client";

export default function SectionScores({ feedback }) {
  const sections = Object.entries(feedback);

  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-2xl font-bold text-gray-900">
        Resume Section Analysis
      </h2>

      <div className="space-y-8">
        {sections.map(([key, value]) => (
          <div key={key}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold capitalize">
                {key}
              </h3>

              <span className="font-bold">
                {value.score}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-gray-200">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  value.score >= 85
                    ? "bg-green-500"
                    : value.score >= 70
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{
                  width: `${value.score}%`,
                }}
              />
            </div>

            <p className="mt-3 text-sm text-gray-500">
              {value.feedback}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}