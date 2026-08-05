export default function SummaryCard({
  summary,
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">
        Resume Summary
      </h2>

      <p className="mt-4 leading-7 text-gray-600">
        {summary}
      </p>
    </div>
  );
}