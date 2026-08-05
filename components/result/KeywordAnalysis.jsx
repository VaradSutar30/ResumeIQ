export default function KeywordAnalysis({
  matchedSkills,
  missingSkills,
}) {
  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-2xl font-bold">
        Keyword Analysis
      </h2>

      <div className="grid gap-6 lg:grid-cols-2">

        <div>
          <h3 className="mb-4 font-bold text-green-600">
            Matched Keywords
          </h3>

          <div className="space-y-2">
            {matchedSkills.map((skill) => (
              <div
                key={skill}
                className="rounded-lg bg-green-50 p-3"
              >
                ✅ {skill}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-red-600">
            Missing Keywords
          </h3>

          <div className="space-y-2">
            {missingSkills.map((skill) => (
              <div
                key={skill}
                className="rounded-lg bg-red-50 p-3"
              >
                ❌ {skill}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}