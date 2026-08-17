import { NextResponse } from "next/server";
import { extractPdfText } from "@/services/pdfParser";
import { analyzeResume } from "@/services/gemini";

export async function POST(request) {
  try {
    // 1. Get form data
    const formData = await request.formData();

    const resume = formData.get("file");
    const jd = formData.get("jd");

    // 2. Validate resume
    if (!resume) {
      return NextResponse.json(
        {
          success: false,
          message: "No resume file provided.",
        },
        { status: 400 }
      );
    }

    console.log(
      "Resume received:",
      resume.name,
      resume.type,
      resume.size
    );

    // 3. Extract Job Description
    let jdText = "";

    if (jd) {
      if (typeof jd === "string") {
        jdText = jd;
      } else if (jd instanceof File) {
        console.log(
          "JD file received:",
          jd.name,
          jd.type,
          jd.size
        );

        jdText = await extractPdfText(jd);
      }
    }

    // 4. Extract Resume Text
    console.log("Extracting resume text...");

    const resumeText = await extractPdfText(resume);

    console.log(
      "Resume text extracted:",
      resumeText?.length || 0,
      "characters"
    );

    // 5. Check extracted text
    if (!resumeText || resumeText.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Could not extract text from the resume. Please upload a valid PDF.",
        },
        { status: 400 }
      );
    }

    // 6. Send resume + JD to Gemini
    console.log("Sending resume to Gemini...");

    const result = await analyzeResume(resumeText, jdText);

    console.log("Resume analysis completed successfully.");

    // 7. Return result
    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    // 8. Log actual backend error
    console.error("=================================");
    console.error("BACKEND API ERROR");
    console.error("=================================");
    console.error(error);
    console.error("Message:", error?.message);
    console.error("Stack:", error?.stack);

    const errorMessage =
      error?.message || String(error) || "Unknown error occurred";

    // 9. Detect Gemini quota/rate-limit errors
    const lowerMessage = errorMessage.toLowerCase();

    const isRateLimit =
      lowerMessage.includes("quota") ||
      lowerMessage.includes("429") ||
      lowerMessage.includes("rate limit") ||
      lowerMessage.includes("resource exhausted");

    const status = isRateLimit ? 429 : 500;

    const userFriendlyMessage = isRateLimit
      ? "AI quota exceeded. Please wait and try again."
      : "Failed to analyze the resume. Please check the server terminal for the exact error.";

    return NextResponse.json(
      {
        success: false,
        message: userFriendlyMessage,
        details: errorMessage,
      },
      { status }
    );
  }
}