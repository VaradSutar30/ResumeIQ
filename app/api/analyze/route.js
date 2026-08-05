import { NextResponse } from "next/server";
import { extractPdfText } from "@/services/pdfParser";
import { analyzeResume } from "@/services/gemini";

export async function POST(request) {
  try {
    const formData = await request.formData();

    const resume = formData.get("resume");
    const jd = formData.get("jd");

    // 1. Validate inputs
    if (!resume || !jd) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide both a Resume and a Job Description.",
        },
        { status: 400 }
      );
    }

    // 2. Extract Job Description Text safely (Handles both String and PDF File)
    let jdText = "";
    if (typeof jd === "string") {
      jdText = jd;
    } else {
      jdText = await extractPdfText(jd);
    }

    // 3. Extract Resume Text
    const resumeText = await extractPdfText(resume);

    // 4. Send to Gemini
    const result = await analyzeResume(resumeText, jdText);

    // 5. Return success
    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    // Log the error on the server terminal so you can debug if needed
    console.error("Backend API Error:", error);

    const errorMessage = error?.message || String(error) || "Unknown error occurred";
    
    // Check if the error is a Gemini Rate Limit / Quota issue
    const isRateLimit = errorMessage.toLowerCase().includes("quota") || errorMessage.includes("429");
    const status = isRateLimit ? 429 : 500;
    
    const userFriendlyMessage = isRateLimit 
      ? "AI quota exceeded. Please wait 30 seconds and try again." 
      : "Failed to analyze the resume. Please check your file and try again.";

    // Return a clean, guaranteed-to-serialize JSON object
    return NextResponse.json(
      {
        success: false,
        message: userFriendlyMessage,
        details: errorMessage // Only keeping the string message, dropping the un-serializable stack trace
      },
      { status: status }
    );
  }
}