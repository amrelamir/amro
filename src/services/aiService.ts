import { GoogleGenAI } from "@google/genai";

// Use lazy initialization as per guidelines
let aiClient: GoogleGenAI | null = null;

export function getAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. AI features will be disabled.");
      return null;
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

export async function generateContent(prompt: string, systemInstruction?: string) {
  const ai = getAI();
  if (!ai) return "AI service unavailable.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || "You are a professional digital marketing assistant for Amr, a Digital Sales Machine expert."
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Generation error:", error);
    return "Error generating content.";
  }
}
