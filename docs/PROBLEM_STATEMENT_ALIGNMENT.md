<div align="center">

# 🎯 Problem Statement Alignment

*How **RESQ GRID** directly solves the emergency triage and volunteer coordination bottleneck.*

[![Back to README](https://img.shields.io/badge/←_Back_to-README-00ff88?style=flat-square)](../README.md)

</div>

---

## The Core Problem

When a disaster hits, emergency responders are flooded with **unstructured, multilingual, high-volume distress signals** across text and voice channels. Manual triage—reading every message, translating it, locating it on a map, and finding a nearby qualified volunteer—wastes critical response time.

---

## How RESQ GRID Aligns End-to-End

| Problem Challenge | RESQ GRID Solution | Codebase Implementation |
|---|---|---|
| **Unstructured, messy distress reports** | AI extracts `category`, `urgency`, `location_text`, `quantity_details`, and `confidence` into strict JSON. | `functions/src/aiExtractor.js` |
| **Language barriers in crisis zones** | Supports 6+ languages via text or voice and translates into an actionable English summary (`description_en`). | `web/src/components/sections/IntakeSection.jsx`, `aiExtractor.js` |
| **Slow manual volunteer assignment** | Computes haversine distance to available volunteers and uses Gemini to pick the best skill + proximity match with a clear rationale. | `functions/src/geocode.js`, `functions/src/aiMatcher.js` |
| **Risk of spam or false dispatches** | Every signal passes through a `needs_approval` review column before appearing on the tactical map or reaching volunteers. | `web/src/pages/AdminDashboard.jsx`, `functions/src/app.js` |
| **Lack of situational awareness** | Real-time 3D globe, Leaflet tactical map with dispatch routes, Kanban board, and Operations Analytics. | `GlobeScene.jsx`, `TacticalMap.jsx`, `KanbanBoard.jsx`, `AnalyticsView.jsx` |
| **Disconnected field volunteers** | Dedicated volunteer onboarding (skills + location) and mission dashboard with Accept / Decline / Complete actions. | `SkillSetupPage.jsx`, `VolunteerDashboard.jsx` |

---

## Outcome

**RESQ GRID** compresses the path from **raw distress signal → structured intelligence → verified volunteer dispatch** to under a minute while preserving human oversight at every critical decision point.
