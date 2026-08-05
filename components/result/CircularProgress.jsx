"use client";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function CircularProgress({
  score,
  rating,
}) {
  const color =
    score >= 85
      ? "#22c55e"
      : score >= 70
      ? "#f59e0b"
      : "#ef4444";

  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">

      <div className="mx-auto h-52 w-52">

        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            pathColor: color,
            textColor: "#111827",
            trailColor: "#e5e7eb",
            strokeLinecap: "round",
            pathTransitionDuration: 1.5,
          })}
        />

      </div>

      <h2 className="mt-6 text-center text-3xl font-bold">
        ATS Score
      </h2>

      <span className="mx-auto mt-4 block w-fit rounded-full bg-green-100 px-5 py-2 font-semibold text-green-700">
        {rating}
      </span>

    </div>
  );
}