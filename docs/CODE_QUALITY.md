<div align="center">

# 🧩 Code Quality

*Modular architecture, predictable schemas, and clean separation of concerns across **RESQ GRID**.*

[![Back to README](https://img.shields.io/badge/←_Back_to-README-00ff88?style=flat-square)](../README.md)

</div>

---

## 1. Separation of Concerns

**RESQ GRID** enforces a clean boundary between UI presentation, state/real-time hooks, API adapters, and backend AI/data services:

| Layer | Location | Responsibility |
|---|---|---|
| **Pages** | `web/src/pages/` | Route-level views (`LandingPage`, `AuthPage`, `SkillSetupPage`, `AdminDashboard`, `VolunteerDashboard`). |
| **UI & Visuals** | `web/src/components/` | Focused components grouped by domain (`globe/`, `map/`, `dashboard/`, `sections/`, `landing/`, `layout/`, `ui/`). |
| **Hooks** | `web/src/hooks/` | Reusable state and side-effect logic (`useLiveTasks`, `useVoiceRecorder`, `useVolunteers`, `useToasts`, `useGlobeState`). |
| **Client Adapters** | `web/src/lib/` | API base URL resolution (`apiBase.js`) and Firestore-to-UI normalization (`taskAdapter.js`). |
| **Backend Services** | `functions/src/` | Isolated modules for Express routing (`app.js`), Gemini extraction (`aiExtractor.js`), matching (`aiMatcher.js`), geocoding (`geocode.js`), and seeding (`seed.js`). |

---

## 2. Deterministic AI Contracts

- **Strict JSON Schemas**: Both `extractRequestData` / `extractRequestFromAudio` (`functions/src/aiExtractor.js`) and `findBestVolunteerMatch` (`functions/src/aiMatcher.js`) configure Gemini with `responseMimeType: "application/json"` and explicit `responseSchema` definitions (`SchemaType.OBJECT`).
- **Low-Temperature Inference**: Extraction uses `temperature: 0.1` and matching uses `temperature: 0.2` to keep outputs consistent and repeatable.
- **Graceful Fallback**: When confidence drops below `0.6` or an extraction error occurs, `aiExtractor.js` returns a typed `FALLBACK` object (`location_text: "NEEDS MANUAL REVIEW"`, `confidence: 0.0`) rather than crashing the request pipeline.

---

## 3. Style & Contribution Standards

- **Design Tokens**: All colors, typography (`Inter` and `JetBrains Mono`), and spacing are centralized in `web/src/styles/tokens.css`.
- **Team Conventions**: [CONTRIBUTING.md](../CONTRIBUTING.md) documents branch naming (`feat/`, `fix/`, `docs/`, `chore/`), conventional commit prefixes, PR templates, and high-collision file guidelines.
- **ES Modules Throughout**: Both `web/` and `functions/` use standard ES modules (`"type": "module"`).
