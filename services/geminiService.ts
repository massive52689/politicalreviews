
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, SentimentLabel } from "../types";

const SYSTEM_INSTRUCTION = `You are a specialized NLP model for sentiment analysis of political reviews. 
Your task is to analyze political text objectively for academic research purposes. 
Classify the sentiment as Positive, Negative, or Neutral.
Provide a confidence score between 0 and 1.
Identify key words or phrases that influenced your decision.
Provide a brief 2-3 line explanation of the sentiment analysis.
Ensure the analysis is unbiased and does not generate political opinions or persuasive content.`;

export async function analyzePoliticalSentiment(text: string): Promise<AnalysisResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following political review text:\n\n"${text}"`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: {
              type: Type.STRING,
              description: "The sentiment label (Positive, Negative, or Neutral)",
              enum: [SentimentLabel.POSITIVE, SentimentLabel.NEGATIVE, SentimentLabel.NEUTRAL]
            },
            confidenceScore: {
              type: Type.NUMBER,
              description: "A score between 0 and 1 representing model confidence"
            },
            keyIndicators: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of keywords or phrases that influenced the sentiment"
            },
            explanation: {
              type: Type.STRING,
              description: "A 2-3 line explanation of the analysis"
            }
          },
          required: ["sentiment", "confidenceScore", "keyIndicators", "explanation"],
          propertyOrdering: ["sentiment", "confidenceScore", "keyIndicators", "explanation"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr.trim()) as AnalysisResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze sentiment. Please try again.");
  }
}
