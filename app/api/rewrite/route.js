import { NextResponse } from "next/server";

export async function POST(req) {
  const { summary } = await req.json();

  return NextResponse.json({
    rewritten:
      "Experienced Full Stack Developer with expertise in React, Next.js, Node.js and modern web technologies. Strong ability to build scalable applications while following best engineering practices.",
  });
}