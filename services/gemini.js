export async function analyzeResume(resumeText, jobDescription) {
  const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the resume against the job description.

Resume:
${resumeText}

--------------------------------

Job Description:
${jobDescription}

Return ONLY valid JSON in this format:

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
    "summary": {
      "score": 0,
      "feedback": ""
    },
    "skills": {
      "score": 0,
      "feedback": ""
    },
    "projects": {
      "score": 0,
      "feedback": ""
    },
    "experience": {
      "score": 0,
      "feedback": ""
    },
    "education": {
      "score": 0,
      "feedback": ""
    }
  }
}


`;

  const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    }),
  }
);

  const data = await response.json();

  if (!response.ok) {
    console.error(data);
    throw new Error(data.error?.message || "Gemini API Error");
  }

  const text = data.candidates[0].content.parts[0].text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(text);
}