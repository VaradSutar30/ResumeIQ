import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function analyzeResume(resumeText, jobDescription) {
  const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the resume against the job description.

Resume:
${resumeText}

--------------------------------

Job Description:
${jobDescription}

Return ONLY valid JSON matching this exact structure:
{
  "atsScore": 0,
  "overallRating": "",
  "summary": "",
  "keywordCoverage": 0,
  "grammarScore": 0,
  "readabilityScore": 0,
  "formatScore": 0,
  "matchedSkills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "priorityImprovements": [
    {
      "priority": "",
      "title": ""
    }
  ],
  "resumeChecks": [],
  "sectionFeedback": {
    "summary": { "score": 0, "feedback": "" },
    "skills": { "score": 0, "feedback": "" },
    "projects": { "score": 0, "feedback": "" },
    "experience": { "score": 0, "feedback": "" },
    "education": { "score": 0, "feedback": "" }
  }
}`;

  const maxRetries = 3;
  let attempt = 0;

  while (attempt < maxRetries) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      if (!response.text) {
        throw new Error("Empty response from Gemini API.");
      }

      return JSON.parse(response.text);
    } catch (error) {
      attempt++;
      if (attempt >= maxRetries) {
        console.error("Gemini Execution Error:", error);
        throw new Error(error.message || "Failed to analyze resume with Gemini.");
      }

      const waitTime = Math.pow(2, attempt) * 1000;
      console.warn(`Gemini busy/failed. Retrying in ${waitTime}ms... (Attempt ${attempt}/${maxRetries})`);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
  }
}