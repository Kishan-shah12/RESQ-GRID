<div align="center">

# 🔐 Security

*Credential isolation, human-in-the-loop gating, and role-safe data access in **RESQ GRID**.*

[![Back to README](https://img.shields.io/badge/←_Back_to-README-00ff88?style=flat-square)](../README.md)

</div>

---

## 1. Secret & Credential Hygiene

| Asset | Protection |
|---|---|
| `GEMINI_API_KEY` | Stored server-side in `functions/.env` and loaded via `dotenv`; never exposed to the browser bundle. Server refuses to start (`process.exit(1)`) if missing (`functions/src/index.js`). |
| `serviceAccountKey.json` | Used only by `firebase-admin` on the backend (`functions/src/firebase.js`); excluded from Git via `.gitignore`. |
| `web/.env.local` | Holds public Firebase Web SDK keys locally; excluded via `.gitignore` (`.env.*` with `!.env.*.example`). |

---

## 2. Human-in-the-Loop Triage Gate

- **Unverified Signal Quarantine**: Newly extracted distress signals enter `needs_approval` / `needs_review` and **never** appear on the public/tactical map or reach volunteers automatically.
- **Coordinator Approval Required**: Only after a coordinator reviews and approves a signal (`/approve-request` or `/approve-all`) does it transition to `pending` and become eligible for volunteer matching. This prevents spam, duplicates, or low-confidence extractions from triggering false dispatches.

---

## 3. Authentication & Role Integrity

- **Firebase Authentication**: Coordinators and volunteers authenticate via Firebase Auth (`web/src/firebaseClient.js`).
- **Role Preservation**: The `/add-user` onboarding endpoint in `functions/src/app.js` restricts self-onboarding to the `VOLUNTEER` role while preserving seeded `ADMIN` roles so a client cannot self-escalate to coordinator privileges.
- **Firestore Read Rules**: Recommended Firestore security rules require `request.auth != null` for both `requests` and `users` collections, preventing unauthenticated reads of distress reports or volunteer profiles.
- **Payload Size Guard**: Express JSON body parsing is explicitly capped (`express.json({ limit: "12mb" })`) to accommodate base64 WAV audio uploads while bounding memory exposure.
