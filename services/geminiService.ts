import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Fallback mock response if no API key is present
const MOCK_RECOMMENDATION = `Here are some songs for your mood:
1. "Midnight City" by M83
2. "Nightcall" by Kavinsky
3. "Resonance" by Home
4. "Space Song" by Beach House`;

export const getMusicRecommendations = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    console.warn("No API_KEY found in process.env");
    return new Promise(resolve => setTimeout(() => resolve(MOCK_RECOMMENDATION), 1000));
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a music expert DJ. Recommend 5 songs based on this user request: "${prompt}". 
      Format the output as a clean list of "Song Title - Artist". Do not add introductory text.`,
    });
    
    return response.text || "Could not generate recommendations.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't reach the AI DJ right now.";
  }
};