import { GoogleGenAI, Type } from "@google/genai";
import { NutritionalInfo, HealthRating } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface AnalysisResult {
  dishName: string;
  nutritionalInfo: NutritionalInfo;
  healthRating: HealthRating;
  aiAdvice: string;
}

export async function analyzeHawkerFood(imageBase64: string, medicalConditions: string[]): Promise<AnalysisResult> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze this photo of Singaporean hawker food. 
    1. Identify the dish name.
    2. Estimate nutritional content per serving (Calories, Protein, Fat, Carbs, Sugar, Sodium).
    3. Provide a health rating (Healthy, Moderate, High-risk) based on Singapore Health Promotion Board (HPB) standards.
    4. Provide a short piece of personalized advice based on these medical conditions: ${medicalConditions.join(", ") || "None"}.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: imageBase64.split(",")[1] || imageBase64,
            },
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dishName: { type: Type.STRING },
          nutritionalInfo: {
            type: Type.OBJECT,
            properties: {
              calories: { type: Type.NUMBER },
              protein: { type: Type.NUMBER },
              fat: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              sugar: { type: Type.NUMBER },
              sodium: { type: Type.NUMBER },
            },
            required: ["calories", "protein", "fat", "carbs", "sugar", "sodium"],
          },
          healthRating: { 
            type: Type.STRING,
            enum: ["Healthy", "Moderate", "High-risk"]
          },
          aiAdvice: { type: Type.STRING },
        },
        required: ["dishName", "nutritionalInfo", "healthRating", "aiAdvice"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
