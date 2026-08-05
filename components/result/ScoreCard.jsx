export default function ScoreCard({
  title,
  score,
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        {score}%
      </h2>
    </div>
  );
}