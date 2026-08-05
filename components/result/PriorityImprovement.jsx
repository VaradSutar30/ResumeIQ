"use client";

import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function PriorityImprovement({
  improvements,
}) {
  const getIcon = (priority) => {
    switch (priority) {
      case "High":
        return (
          <AlertTriangle
            className="text-red-500"
            size={22}
          />
        );

      case "Medium":
        return (
          <AlertCircle
            className="text-yellow-500"
            size={22}
          />
        );

      default:
        return (
          <CheckCircle2
            className="text-green-500"
            size={22}
          />
        );
    }
  };

  const getBadge = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-600";

      case "Medium":
        return "bg-yellow-100 text-yellow-600";

      default:
        return "bg-green-100 text-green-600";
    }
  };

  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">

      <h2 className="mb-8 text-2xl font-bold">
        Priority Improvements
      </h2>

      <div className="space-y-5">

        {improvements.map((item, index) => (

          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border p-5 hover:shadow transition"
          >

            <div className="flex items-center gap-4">

              {getIcon(item.priority)}

              <div>

                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500">
                  Recommended improvement
                </p>

              </div>

            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${getBadge(item.priority)}`}
            >
              {item.priority}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}