export default function SkillSection({
  title,
  skills,
  color,
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold">
        {title}
      </h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${color}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}