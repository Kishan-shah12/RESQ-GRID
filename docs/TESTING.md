<div align="center">

# 🧪 Testing & Verification

*Validation workflows, demo seeding, and health checks for **RESQ GRID**.*

[![Back to README](https://img.shields.io/badge/←_Back_to-README-00ff88?style=flat-square)](../README.md)

</div>

---

## 1. Built-in Verification Tools

| Mechanism | Command / Endpoint | Purpose |
|---|---|---|
| **Liveness Probe** | `GET /health` | Confirms the Express backend (`resq-grid-functions`) is up and responding. |
| **Demo Seeding** | `npm --prefix functions run seed` | Populates 1 demo coordinator (`admin@resqgrid.demo`), 6 geo-distributed volunteers across India, and 8 sample requests in `needs_approval`. |
| **Clean Reset** | `npm --prefix functions run reset` | Wipes existing demo records and reseeds a clean baseline state (`src/seed.js --reset`). |
| **Multilingual Fixtures** | `IntakeSection.jsx` (`DEMO_INPUT`, `DEMO_INPUT_ES`, `DEMO_INPUT_HI`) | Built-in English, Spanish, and Hindi distress payloads for repeatable extraction testing. |

---

## 2. End-to-End Verification Checklist

Before merging changes (per [CONTRIBUTING.md](../CONTRIBUTING.md)), verify the core workflow locally:

1. **Intake & Extraction**: Submit both a text report and a recorded voice message; confirm `category`, `urgency`, `location_text`, `language`, and `description_en` populate accurately.
2. **Low-Confidence Fallback**: Verify malformed or ambiguous input safely falls back to `NEEDS MANUAL REVIEW` instead of throwing an unhandled 500 error.
3. **Coordinator Triage**: Approve a `needs_approval` card and confirm it transitions to `pending` and appears on the Leaflet tactical map.
4. **AI Matching**: Trigger `/match-request` and verify an available volunteer is assigned with a distance-aware rationale.
5. **Volunteer Lifecycle**: Accept (`dispatched`), decline (returns to `pending`), and complete (`completed`) a mission from the Volunteer Dashboard.

---

## 3. Current Testing Scope

> [!NOTE]
> Automated unit and integration test runners (e.g., Vitest / Jest / Supertest) are not yet configured in `package.json`. Validation currently relies on `/health` checks, seeded dataset resets, and end-to-end manual verification of the core workflow.
