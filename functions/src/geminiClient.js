import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const DEFAULT_MODELS = [
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
];

function getModelCandidates() {
  const configured = process.env.GEMINI_MODEL?.trim();
  return [
    ...new Set(
      configured ? [configured, ...DEFAULT_MODELS] : DEFAULT_MODELS,
    ),
  ];
}

/**
 * Calls Gemini generateContent with ordered model fallback so quota/404 errors
 * on one model automatically roll over to the next candidate.
 */
export async function generateStructuredJSON({
  schema,
  temperature = 0.1,
  contents,
}) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  const candidates = getModelCandidates();
  let lastError = null;

  for (const modelName of candidates) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: schema,
          temperature,
        },
      });
      const result = await model.generateContent(contents);
      return JSON.parse(result.response.text());
    } catch (error) {
      lastError = error;
      console.warn(
        `[Gemini] ${modelName} failed (${error.status || error.message}); trying fallback if available.`,
      );
    }
  }

  throw lastError || new Error("All Gemini model candidates failed.");
}
