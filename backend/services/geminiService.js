const axios = require('axios');
require('dotenv').config();

async function analyzeResumeWithGemini(resumeText) {
  const apiKey = process.env.GEMINI_API_KEY;
  const projectId = process.env.GCP_PROJECT_ID; // Add this to your .env
  const location = 'us-central1'; // Your Google Cloud region

  // Construct full Vertex AI Gemini model predict endpoint
  const url = `https://${location}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${location}/publishers/google/models/gemini-pro:predict?key=${apiKey}`;

  // Compose prompt with your resume text
  const prompt = `
You are a technical recruiter and career coach. Extract structured JSON from this resume:

${resumeText}

Output only valid JSON matching this structure:
{
  "name": "string | null",
  "email": "string | null",
  "phone": "string | null",
  "linkedin_url": "string | null",
  "portfolio_url": "string | null",
  "summary": "string | null",
  "work_experience": [{ "role": "string", "company": "string", "duration": "string", "description": ["string"] }],
  "education": [{ "degree": "string", "institution": "string", "graduation_year": "string" }],
  "technical_skills": ["string"],
  "soft_skills": ["string"],
  "resume_rating": "number (1-10)",
  "improvement_areas": "string",
  "upskill_suggestions": ["string"]
}
`;

  const requestBody = {
    instances: [{ content: prompt }],
    parameters: {
      temperature: 0.3,
      maxOutputTokens: 1000
    }
  };

  try {
    const response = await axios.post(url, requestBody);
    const prediction = response.data.predictions?.[0]?.content || '';

    // Clean code block markdown if any, parse JSON
    const jsonText = prediction.replace(/^\s*``````$/, '').trim();

    return JSON.parse(jsonText);
  } catch (err) {
    throw new Error(`Gemini API request failed: ${err.response?.data?.error?.message || err.message}`);
  }
}

module.exports = { analyzeResumeWithGemini };
