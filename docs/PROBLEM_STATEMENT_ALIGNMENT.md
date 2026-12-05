<div align="center">

# 🎯 Problem Statement Alignment

*Direct traceability from every emergency coordination challenge to its implemented **RESQ GRID** capability.*

[![Problem Statement](https://img.shields.io/badge/←_Problem_Statement-ff3333?style=flat-square)](./PROBLEM_STATEMENT.md)
[![Solution](https://img.shields.io/badge/Solution-4285F4?style=flat-square)](./SOLUTION.md)
[![Back to README](https://img.shields.io/badge/README-00ff88?style=flat-square)](../README.md)

</div>

---

## Traceability Matrix

| Problem Requirement | Implemented Solution | Codebase Reference |
|---|---|---|
| **1. Unstructured distress intake** | Single-pass Gemini extraction (`gemini-3.5-flash-lite` / `gemini-3.6-flash`) using `responseSchema` to output `category`, `urgency`, `location_text`, `quantity_details`, and `confidence`. | [aiExtractor.js](../functions/src/aiExtractor.js), [geminiClient.js](../functions/src/geminiClient.js) |
| **2. Multilingual & voice accessibility** | Supports text and base64 WAV voice input in 6+ languages, auto-detecting ISO 639-1 language and generating an English summary (`description_en`). | [IntakeSection.jsx](../web/src/components/sections/IntakeSection.jsx), [useVoiceRecorder.js](../web/src/hooks/useVoiceRecorder.js) |
| **3. Victim help-seeking & live tracking** | Dedicated `VICTIM` role where requesters submit help signals and track matched volunteer name, status, route line, and exact `km` distance on the map. | [VictimDashboard.jsx](../web/src/pages/VictimDashboard.jsx), [TacticalMap.jsx](../web/src/components/map/TacticalMap.jsx) |
| **4. Skill-matched volunteer routing** | Volunteers see requests filtered to their registered skill profile and can claim/accept matching requests or receive AI-scored assignments with rationale. | [VolunteerDashboard.jsx](../web/src/pages/VolunteerDashboard.jsx), [taskAdapter.js](../web/src/lib/taskAdapter.js), [aiMatcher.js](../functions/src/aiMatcher.js) |
| **5. Spatial awareness & distance calculation** | City dictionary geocoding + GPS fallback + haversine distance computation rendered on a dark-themed OpenStreetMap Leaflet map and Three.js 3D globe. | [geocode.js](../functions/src/geocode.js), [TacticalMap.jsx](../web/src/components/map/TacticalMap.jsx), [GlobeScene.jsx](../web/src/components/globe/GlobeScene.jsx) |
| **6. Real-time reliability under load** | Firestore `onSnapshot` live subscriptions with automatic 3-second REST polling fallback (`/tasks`), plus human-in-the-loop review for unauthenticated intake. | [useLiveTasks.js](../web/src/hooks/useLiveTasks.js), [app.js](../functions/src/app.js) |

---

## Alignment Summary

- **Zero wasted triage time**: Raw text/voice distress converts into structured, geo-located requests in seconds.
- **Precision matching**: Volunteers only receive and accept requests matching their verified skills and proximity.
- **Closed-loop transparency**: Victims are never left in the dark—they track responder assignment and distance live on the map from intake to completion.
