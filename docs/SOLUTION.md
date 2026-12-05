<div align="center">

# 💡 Solution — RESQ GRID

*An AI-Powered Emergency Intelligence & Rescue Coordination Platform connecting Victims, Skill-Matched Volunteers, and Coordinators in real time.*

[![Back to README](https://img.shields.io/badge/←_Back_to-README-00ff88?style=flat-square)](../README.md)
[![Problem Alignment](https://img.shields.io/badge/Next-Problem_Alignment_→-00ff88?style=flat-square)](./PROBLEM_STATEMENT_ALIGNMENT.md)

</div>

---

## 1. End-to-End Rescue Pipeline

**RESQ GRID** automates triage while keeping humans in control of critical decisions:

```
  🆘 Victim (Text / Voice)
         │
         ▼
  🧠 Gemini AI Extraction (gemini-3.5-flash-lite / gemini-3.6-flash)
     • Structured JSON via responseSchema (category, urgency, location, language, summary)
         │
         ▼
  📍 Geocoding & Haversine Scoring
     • Resolves city/area or falls back to requester GPS coordinates
         │
         ├──► 🧑‍🚒 Skill-Matched Volunteer Feed (Accept → Dispatched)
         │
         └──► 🛰️ Coordinator Command Center (Kanban, 3D Globe, AI Match, Analytics)
                     │
                     ▼
  🗺️ Live Tactical Map (Victim & Volunteer)
     • Real-time responder pin, dashed dispatch route, and exact distance (km)
```

---

## 2. Three-Role Architecture

### 🆘 Victim / Help Requester (`VICTIM`)
- **Multimodal Distress Intake**: Submit help requests via **text** or **voice recording** across 6+ languages (`en`, `es`, `hi`, `fr`, `pt`, `ar`).
- **Automatic Location Fallback**: If no city is named in the message, the requester's GPS/setup coordinates are attached automatically.
- **Live Responder Tracker**: View request status (`pending` → `dispatched` → `completed`), assigned volunteer details, and **real-time responder pin + route + exact distance in km** on the OpenStreetMap Leaflet map.

### 🧑‍🚒 Field Volunteer (`VOLUNTEER`)
- **Skill-Profile Onboarding**: Registers skills (`medical`, `first aid`, `food prep`, `logistics`, `transport`, `shelter`, `communications`, `translation`) and base GPS/city location.
- **Skill-Matched Request Feed**: `taskMatchesVolunteerSkills()` filters open requests so volunteers see and accept help requests aligned with their capabilities.
- **One-Click Dispatch**: Accepting a request computes exact haversine distance (`assigned_volunteer_distance_km`), updates status to `dispatched`, and streams live coordinates to the victim.

### 🛰️ Operations Coordinator (`ADMIN`)
- **3D Globe & Tactical Map**: Global overview on a Three.js globe (`GlobeScene`) plus street-level routing on Leaflet (`TacticalMap`).
- **AI Matchmaker**: Gemini selects the optimal volunteer by skill match and lowest `distance_km` with a concise human-readable rationale.
- **Operations Analytics**: Category mix, urgency distribution, response-time histogram, hot zones, and volunteer leaderboard.
