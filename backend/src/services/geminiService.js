const { GoogleGenAI } = require("@google/genai");

// Access your API key as an environment variable
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

exports.analyzeContent = async (text) => {
    try {
        const prompt = `
      Analyze the following news text for authenticity. 
      Determine if it is likely Fake, Real, or Uncertain.
      Provide a confidence score (0-100).
      Summarize the content.
      List key evidence or indicators (bias, sensationalism, factual errors).
      
      Return the response in strictly valid JSON format:
      {
        "status": "fake | real | uncertain",
        "score": number,
        "summary": "string",
        "evidence": ["string", "string"]
      }

      Text:
      ${text.substring(0, 10000)}
    `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        const textResponse = response.text;

        // Clean up markdown code blocks if present
        const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Gemini API Error:", error);
        // Fallback mock response for testing if API fails or key is missing
        return {
            status: "uncertain",
            score: 0,
            summary: "Analysis failed or API key missing. " + error.message,
            evidence: ["API Error"]
        };
    }
};
