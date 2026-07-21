const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = 'AIzaSyDMGNZco6slgje-BBpW9lpT1gC7wqNiFO4';
const genAI = new GoogleGenerativeAI(apiKey);

async function run() {
  const modelName = "gemini-2.5-flash";
  console.log("Using model:", modelName);
  
  const model = genAI.getGenerativeModel({ 
    model: modelName,
    generationConfig: { responseMimeType: "application/json" }
  });

  const prompt = `Analyze this resume text and provide a comprehensive evaluation matching this exact JSON structure:
  {
    "weakPhrases": [
      { "phrase": "responsible for", "suggestion": "Managed", "location": "Experience section" }
    ],
    "missingActionVerbs": ["Led", "Optimized", "Architected"],
    "unclearSections": [
      { "section": "Work Experience", "issue": "Lacks quantifiable achievements" }
    ],
    "atsIssues": [
      { "issue": "Uses uncommon fonts", "severity": "medium" }
    ],
    "scores": {
      "clarity": 85,
      "actionVerbs": 75,
      "atsCompatibility": 90,
      "keywordRelevance": 80,
      "skillsMatch": 85,
      "experienceRelevance": 70,
      "educationMatch": 95,
      "resumeStructure": 80
    },
    "feedback": {
      "avgSentenceLength": 18,
      "keywordCount": 14,
      "clarityMessage": "Your sentences are concise and easy to read."
    },
    "summary": {
      "totalIssues": 3,
      "criticalIssues": 0,
      "improvements": 4
    }
  }
  
  Resume text:
  John Doe
  Software Engineer with 5 years of experience in JavaScript, React, Node.js, and SQL.
  Managed a team and responsible for delivering projects.
  Education: Bachelor in Computer Science from University.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    console.log("Raw response text:");
    console.log(text);
    
    // Parse
    const startIndex = text.indexOf("{");
    const endIndex = text.lastIndexOf("}");
    if (startIndex !== -1 && endIndex !== -1) {
      const parsed = JSON.parse(text.substring(startIndex, endIndex + 1));
      console.log("Parsed successfully:", parsed);
    } else {
      console.log("Failed to find JSON bounds.");
    }
  } catch (err) {
    console.error("AI call failed:", err);
  }
}

run();
