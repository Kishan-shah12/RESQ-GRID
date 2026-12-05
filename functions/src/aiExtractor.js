import { SchemaType } from "@google/generative-ai";
import { generateStructuredJSON } from "./geminiClient.js";

const extractionSchema = {
  type: SchemaType.OBJECT,
  properties: {
    category: {
      type: SchemaType.STRING,
      enum: ["food", "medicine", "water", "shelter", "general_relief"],
    },
    urgency: {
      type: SchemaType.STRING,
      enum: ["low", "medium", "high", "critical"],
    },
    location_text: { type: SchemaType.STRING },
    quantity_details: { type: SchemaType.STRING },
    confidence: { type: SchemaType.NUMBER },
    language: {
      type: SchemaType.STRING,
      description:
        "ISO 639-1 code of the language the user wrote/spoke in (e.g. en, es, hi, fr, pt, ar, zh). Use 'en' if unsure.",
    },
    description_en: {
      type: SchemaType.STRING,
      description:
        "One-sentence English summary of what the requester needs. Always English regardless of input language.",
    },
  },
  required: [
    "category",
    "urgency",
    "location_text",
    "quantity_details",
    "confidence",
    "language",
    "description_en",
  ],
};

const FALLBACK = {
  category: "general_relief",
  urgency: "high",
  location_text: "NEEDS MANUAL REVIEW",
  quantity_details: "NEEDS MANUAL REVIEW",
  confidence: 0.0,
  language: "en",
  description_en: "NEEDS MANUAL REVIEW",
};

export async function extractRequestData(rawText, languageHint = null) {
  const hintLine = languageHint
    ? `The user is writing in ${languageHint}. `
    : "";
  const prompt = `${hintLine}Extract emergency details. Detect the language (ISO 639-1) and write a short English summary in description_en. Keep location_text and quantity_details in English. Text: "${rawText}"`;
  const extractedData = await generateStructuredJSON({
    schema: extractionSchema,
    temperature: 0.1,
    contents: prompt,
  });

  if (extractedData.confidence < 0.6) {
    return FALLBACK;
  }

  return extractedData;
}

/**
 * Extract emergency details from a base64-encoded audio clip.
 * Mime types Gemini accepts inline: wav, mp3, aiff, aac, ogg, flac.
 * Returns the same schema as extractRequestData plus a transcript field.
 */
export async function extractRequestFromAudio(
  audioBase64,
  mimeType = "audio/wav",
  languageHint = null,
) {
  const hintLine = languageHint
    ? `The speaker is using ${languageHint}. `
    : "";
  const extractedData = await generateStructuredJSON({
    schema: extractionSchema,
    temperature: 0.1,
    contents: [
      {
        inlineData: {
          data: audioBase64,
          mimeType,
        },
      },
      `${hintLine}This is a spoken disaster-relief distress message. First, transcribe it. Then extract emergency details. Detect the spoken language (ISO 639-1) and put a short English summary in description_en. Put the original-language transcript inside quantity_details if it adds context. Keep location_text in English.`,
    ],
  });

  if (extractedData.confidence < 0.6) {
    return FALLBACK;
  }

  return extractedData;
}
