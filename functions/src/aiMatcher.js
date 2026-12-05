import { SchemaType } from "@google/generative-ai";
import { generateStructuredJSON } from "./geminiClient.js";

const matchSchema = {
  type: SchemaType.OBJECT,
  properties: {
    volunteerId: { type: SchemaType.STRING },
    rationale: { type: SchemaType.STRING },
    confidenceScore: { type: SchemaType.NUMBER },
  },
  required: ["volunteerId", "rationale", "confidenceScore"],
};

export async function findBestVolunteerMatch(requestData, availableVolunteers) {
  try {
    const prompt = `You are an expert disaster relief dispatcher.

Emergency Request Details:
${JSON.stringify(requestData, null, 2)}

Available Volunteers (distance_km is the haversine distance to the request, in kilometres; null means unknown):
${JSON.stringify(availableVolunteers, null, 2)}

Pick the SINGLE best volunteer using these priorities, in order:
1. Skill match for the request category (medical for medicine, food prep for food, etc).
2. Lowest distance_km when known.
3. General availability.

If no volunteer is a safe or logical fit, return volunteerId as "NONE".

Return:
- volunteerId: the id of the chosen volunteer (or "NONE")
- rationale: ONE short sentence (max 25 words) that names the volunteer, cites the matching skill, and includes the distance like "1.4 km away" when available.
- confidenceScore: 0.0 to 1.0`;

    return await generateStructuredJSON({
      schema: matchSchema,
      temperature: 0.2,
      contents: prompt,
    });
  } catch (error) {
    console.error("AI Matching Error:", error);
    throw new Error("Failed to generate volunteer match.");
  }
}
