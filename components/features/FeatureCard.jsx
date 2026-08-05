import { ArrowUpRight } from "lucide-react";

export default function FeatureCard({
  icon,
  title,
  description,
  color = "from-violet-500 to-indigo-600",
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-2xl">

      {/* Background Glow */}
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-100 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Icon */}
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${color} text-white shadow-lg`}
      >
        {icon}
      </div>

      {/* Content */}
      <h3 className="mt-6 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 text-gray-500 leading-7">
        {description}
      </p>

      {/* Bottom Link */}
      <div className="mt-8 flex items-center gap-2 font-semibold text-violet-600">
        Learn More
        <ArrowUpRight
          size={18}
          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </div>
  );
}