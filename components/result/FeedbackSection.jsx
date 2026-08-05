export default function FeedbackSection({
  feedback,
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold">
        Section Feedback
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(feedback).map(([key, value]) => (
          <div
            key={key}
            className="rounded-xl border p-4"
          >
            <h3 className="font-semibold capitalize">
              {key}
            </h3>

            <p className="mt-2 text-gray-600">
              {value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}