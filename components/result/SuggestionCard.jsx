export default function SuggestionCard({
  suggestions,
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">
        AI Suggestions
      </h2>

      <ul className="mt-5 space-y-3">
        {suggestions.map((item) => (
          <li
            key={item}
            className="rounded-lg bg-violet-50 p-3"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}