<div align="center">

# ⚡ Efficiency

*Sub-minute distress triage, lightweight geocoding, and resilient real-time synchronization.*

[![Back to README](https://img.shields.io/badge/←_Back_to-README-00ff88?style=flat-square)](../README.md)

</div>

---

## 1. Single-Pass Multimodal AI Pipeline

- **Gemini 2.5 Flash-Lite**: Both text extraction and voice transcription/extraction (`functions/src/aiExtractor.js`) run on `gemini-2.5-flash-lite` in a **single API call** using `responseSchema`, avoiding multi-step chaining latency and brittle post-processing retries.
- **Direct Audio Decoding**: Voice reports are encoded as base64 WAV and decoded directly by Gemini in one round trip—no separate speech-to-text service required.

---

## 2. Fast Local Geocoding & Distance Scoring

- **Zero-Latency City Lookup**: `functions/src/geocode.js` maintains an in-memory dictionary (`CITY_COORDS`) covering major Indian and international cities/localities, resolving coordinates immediately without external geocoding API rate limits or network hops.
- **Haversine Distance Pre-Calculation**: The backend computes exact `distance_km` between each available volunteer and the target signal before invoking `findBestVolunteerMatch`, keeping the matcher prompt compact and deterministic.

---

## 3. Real-Time Sync with Smart Fallback

- **Firestore `onSnapshot`**: `web/src/hooks/useLiveTasks.js` subscribes to live Firestore updates for instant UI reflection across Coordinator and Volunteer views.
- **Automatic Polling Fallback**: If Firestore client reads are blocked by security rules, the hook automatically switches to polling `/tasks` every `3000 ms` (`POLL_INTERVAL_MS`), keeping the UI responsive without manual reloads.

---

## 4. Optimized Frontend Tooling

- **Vite 5 Bundler**: Provides instant ES-module HMR in development and tree-shaken production builds.
- **Seed Isolation (`is_seed`)**: Demo volunteers are tagged `is_seed` so production matching skips unnecessary candidates unless Demo Mode explicitly opts in (`{ includeSeed: true }`).
