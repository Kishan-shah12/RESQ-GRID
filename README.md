<div align="center">

```
██████╗ ███████╗███████╗ ██████╗      ██████╗ ██████╗ ██╗██████╗
██╔══██╗██╔════╝██╔════╝██╔═══██╗    ██╔════╝ ██╔══██╗██║██╔══██╗
██████╔╝█████╗  ███████╗██║   ██║    ██║  ███╗██████╔╝██║██║  ██║
██╔══██╗██╔══╝  ╚════██║██║▄▄ ██║    ██║   ██║██╔══██╗██║██║  ██║
██║  ██║███████╗███████║╚██████╔╝    ╚██████╔╝██║  ██║██║██████╔╝
╚═╝  ╚═╝╚══════╝╚══════╝ ╚══▀▀═╝      ╚═════╝ ╚═╝  ╚═╝╚═╝╚═════╝
```

### **Turn messy distress signals into coordinated rescue action.**

*AI-Powered Emergency Intelligence & Rescue Coordination Platform*  
*Gemini-decoded · 3D Globe · Live Tactical Map · Real-time AI Matching*

<p>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/React-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 18" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Three.js-0.160-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Leaflet-1.9-199900?style=for-the-badge&logo=leaflet&logoColor=white" alt="Leaflet" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Gemini_2.5-Flash--Lite-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Express-4.19-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-00ff88?style=for-the-badge" alt="License: MIT" /></a>
</p>

<p>
  <a href="#-what-is-resq-grid">Overview</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-parameters">Parameters</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-quick-start-local">Quick Start</a> •
  <a href="#-rest-api">REST API</a>
</p>

</div>

---

## ⚡ What is RESQ GRID?

When disaster strikes, the bottleneck isn't compassion — it's **triage**. Distress signals arrive as messy, multilingual, half-finished text or voice messages, and coordinators lose critical minutes manually parsing them.

**RESQ GRID** is an AI-powered emergency operations command center. Feed it a raw cry for help — by **text** or **voice**, in **English, Spanish, Hindi, French, Portuguese, or Arabic** — and the platform orchestrates the entire response:

```
  ✉  Raw Signal  ──►  🤖 Gemini Decode  ──►  📍 Geocode  ──►  ⚖️ AI Match  ──►  🚨 Dispatch
```

The pipeline runs in **under a minute**, keeping a **human coordinator in the loop** for review and approval while updating a **live 3D globe, tactical map, and kanban board** in real time.

---

## ✨ Key Capabilities

| Feature | What it does |
|---|---|
| 🧠 **Multimodal Gemini Intake** | Decodes raw text or spoken WAV distress messages across 6 languages into strict JSON via `responseSchema`. |
| 🌍 **Interactive 3D Globe** | Three.js globe with continent-grouped pins, drag-to-rotate, and hover-to-pause telemetry. |
| 🗺️ **Live Tactical Map** | Leaflet map showing approved signal pins, available volunteer pins, animated routing lines, and distance labels. |
| ⚖️ **Distance & Skill AI Matching** | Computes haversine distance + skill overlap and generates a human-readable rationale (e.g., *"Priya, medical, 1.4 km"*). |
| ✅ **Human-in-the-Loop Triage** | Every signal enters `Awaiting Review` first. Coordinators can approve, bulk-approve, edit fields, or manually assign. |
| 👥 **Role-Based Dashboards** | Volunteers self-onboard with skills & GPS to accept/decline missions; Coordinators command the full grid. |
| 📊 **Operations Analytics** | Real-time category mix, urgency breakdown, response-time histogram, hot zones, and volunteer leaderboard. |
| 🔴 **Resilient Real-Time Sync** | Uses Firestore `onSnapshot` listeners with an automatic REST polling fallback if client rules block reads. |
| 🎬 **Built-in Demo Mode** | Streams 5 realistic distress signals through the live pipeline in ~12 seconds for instant walkthroughs. |

---

## 🛠 Tech Stack

Every technology in **RESQ GRID** is chosen for real-time responsiveness, structured AI reliability, and spatial clarity.

### Frontend & Visualization

| Icon | Technology | Version / Package | Role in RESQ GRID |
|---|---|---|---|
| ![React](https://img.shields.io/badge/-React-20232A?style=flat-square&logo=react&logoColor=61DAFB) | **React** | `react` `18.3.1` | Powers the component architecture for the Landing Page, Auth, Skill Setup, Coordinator Command Center, and Volunteer Dashboard. |
| ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | **Vite** | `vite` `5.4.10` | Provides ultra-fast HMR during local development and optimized static bundling for the web client. |
| ![React Router](https://img.shields.io/badge/-React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) | **React Router** | `react-router-dom` `6.30.3` | Handles client-side routing and role-protected navigation between public, volunteer, and admin views. |
| ![Framer Motion](https://img.shields.io/badge/-Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white) | **Framer Motion** | `framer-motion` `11.18.2` | Drives smooth UI transitions, scrollytelling sections, decoded title animations, and magnetic CTA buttons. |
| ![Three.js](https://img.shields.io/badge/-Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white) | **Three.js + R3F** | `three` `0.160.0`, `@react-three/fiber` `8.15.19`, `@react-three/drei` `9.88.17` | Renders the interactive 3D tactical globe with continent-grouped emergency pins, drag-to-rotate, and hover-to-pause. |
| ![TopoJSON](https://img.shields.io/badge/-TopoJSON-2B5B84?style=flat-square&logo=openstreetmap&logoColor=white) | **TopoJSON Client** | `topojson-client` `3.1.0` | Converts compact geographic topology datasets into coordinates for rendering landmass boundaries on the 3D globe. |
| ![Leaflet](https://img.shields.io/badge/-Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white) | **Leaflet + React Leaflet** | `leaflet` `1.9.4`, `react-leaflet` `4.2.1` | Powers the 2D live tactical map with color-coded urgency markers, volunteer pins, dashed dispatch routes, and distance tooltips. |

### AI, Backend & Data

| Icon | Technology | Version / Package | Role in RESQ GRID |
|---|---|---|---|
| ![Google Gemini](https://img.shields.io/badge/-Gemini_2.5_Flash--Lite-4285F4?style=flat-square&logo=googlegemini&logoColor=white) | **Google Generative AI** | `@google/generative-ai` `0.24.1` | Extracts structured emergency JSON (`category`, `urgency`, `location`, `language`) from text & WAV audio via `responseSchema`, and scores volunteer matches with explanations. |
| ![Node.js](https://img.shields.io/badge/-Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) | **Node.js** | `18+` | Executes the Express API server, AI extraction/matching pipelines, geocoding utilities, and database seeding scripts. |
| ![Express](https://img.shields.io/badge/-Express-000000?style=flat-square&logo=express&logoColor=white) | **Express.js** | `express` `4.19.2` | Exposes REST endpoints (`/extract-request`, `/extract-voice`, `/match-request`, `/approve-request`, mission lifecycle, etc.) with 12 MB JSON support for base64 audio. |
| ![CORS & dotenv](https://img.shields.io/badge/-CORS_%26_dotenv-4B5563?style=flat-square&logo=node.js&logoColor=white) | **CORS & dotenv** | `cors` `2.8.5`, `dotenv` `17.4.2` | Manages cross-origin browser requests and securely loads `GEMINI_API_KEY` and server ports from `.env`. |
| ![Firebase Firestore](https://img.shields.io/badge/-Cloud_Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black) | **Firebase Firestore** | `firebase` `12.12.1`, `firebase-admin` `12.7+` | Stores distress requests and volunteer profiles; streams real-time updates to clients via `onSnapshot` (with REST polling fallback). |
| ![Firebase Auth](https://img.shields.io/badge/-Firebase_Auth-FFA611?style=flat-square&logo=firebase&logoColor=black) | **Firebase Authentication** | `firebase` `12.12.1` | Authenticates coordinators and volunteers with secure session tokens and role-based access control. |

---

## 📋 Parameters

Detailed engineering and evaluation documentation for **RESQ GRID**:

| Parameter | Focus | Document |
|---|---|---|
| 🧩 **Code Quality** | Modular architecture, strict Gemini `responseSchema` contracts, design tokens, and contribution standards | [docs/CODE_QUALITY.md](docs/CODE_QUALITY.md) |
| 🔐 **Security** | Server-side secret isolation, human-in-the-loop triage gate, role preservation, and Firestore rules | [docs/SECURITY.md](docs/SECURITY.md) |
| ⚡ **Efficiency** | Single-pass Gemini 2.5 Flash-Lite inference, local geocoding, and `onSnapshot` + polling fallback | [docs/EFFICIENCY.md](docs/EFFICIENCY.md) |
| 🧪 **Testing** | `/health` probe, `seed`/`reset` scripts, multilingual test fixtures, and E2E verification checklist | [docs/TESTING.md](docs/TESTING.md) |
| ♿ **Accessibility** | 6-language intake, voice-first distress capture, high-contrast command UI, and semantic controls | [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) |
| 🚨 **Problem Statement** | Core disaster triage bottlenecks and pain points across victims, volunteers, and coordinators | [docs/PROBLEM_STATEMENT.md](docs/PROBLEM_STATEMENT.md) |
| 💡 **Solution** | End-to-end 3-role rescue coordination pipeline powered by Gemini AI and live tactical mapping | [docs/SOLUTION.md](docs/SOLUTION.md) |
| 🎯 **Problem Statement Alignment** | Traceability matrix mapping every problem requirement to its codebase implementation | [docs/PROBLEM_STATEMENT_ALIGNMENT.md](docs/PROBLEM_STATEMENT_ALIGNMENT.md) |

---

## 🏛 Architecture

```
┌─────────────────────────────────────────┐       REST (JSON / Base64 Audio)       ┌─────────────────────────────────────────┐
│             Web Client (Vite)           │ ─────────────────────────────────────► │          Backend API (Express)          │
│                                         │                                        │                                         │
│  • React 18 + React Router 6            │                                        │  • Node.js 18+                          │
│  • Three.js 3D Globe + Leaflet Map      │                                        │  • AI Extractor & AI Matcher            │
│  • Framer Motion UI                     │                                        │  • Haversine Geocoder                   │
└────────────────────┬────────────────────┘                                        └────────────────────┬────────────────────┘
                     │                                                                                  │
                     │ onSnapshot (Real-Time)                                                           │ firebase-admin
                     ▼                                                                                  ▼
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                                  Firebase (Auth + Firestore)                                                   │
└────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
                                                                                                        │
                                                                                                        ▼
                                                                                   ┌─────────────────────────────────────────┐
                                                                                   │         Google Gemini 2.5 Flash-Lite    │
                                                                                   │  Multimodal Text/Audio · JSON Schema    │
                                                                                   └─────────────────────────────────────────┘
```

### Request Lifecycle

```
   needs_approval  ──►  needs_review                  ◄── extracted by Gemini
        │                    │
        └─────────┬──────────┘
                  ▼
               pending  ◄──── (coordinator approves)
                  │
                  ▼
               assigned  ◄─── (AI matcher OR manual pick)
                  │
                  ▼
              dispatched  ◄── (volunteer accepts)
                  │
                  ▼
              completed
```

---

## 📁 Repo Structure

```
resq-grid/
├── docs/
│   ├── PROBLEM_STATEMENT.md      # Crisis triage bottleneck & stakeholder pain points
│   ├── SOLUTION.md               # 3-role rescue pipeline & architecture overview
│   ├── PROBLEM_STATEMENT_ALIGNMENT.md
│   ├── CODE_QUALITY.md           # Architecture, schemas & style standards
│   ├── SECURITY.md               # Credential hygiene, triage gate & auth
│   ├── EFFICIENCY.md             # Single-pass AI, local geocoding & sync
│   ├── TESTING.md                # Health probes, seeding & verification
│   ├── ACCESSIBILITY.md          # Multilingual/voice intake & contrast UI
│   └── PROBLEM_STATEMENT_ALIGNMENT.md
├── functions/
│   └── src/
│       ├── app.js                # Express app (all REST routes)
│       ├── index.js              # Local dev server listener (port 8787)
│       ├── aiExtractor.js        # Gemini text + voice extraction (responseSchema)
│       ├── aiMatcher.js          # Volunteer matching prompt + scoring
│       ├── geocode.js            # City → lat/lng dictionary + haversine distance
│       ├── firebase.js           # firebase-admin initialization
│       └── seed.js               # Demo coordinator + 6 volunteers + 8 sample requests
├── web/
│   └── src/
│       ├── pages/                # LandingPage, AuthPage, SkillSetupPage, AdminDashboard, VolunteerDashboard
│       ├── components/
│       │   ├── globe/            # Three.js globe + continent pins
│       │   ├── map/              # Leaflet tactical map
│       │   ├── dashboard/        # Kanban, RequestCard, AnalyticsView
│       │   ├── sections/         # Intake, Operations, Impact, Hero
│       │   ├── landing/          # Decode title, magnetic CTA, scrollytelling
│       │   ├── layout/           # Navbar
│       │   └── ui/               # Toasts, FieldReveal, ScrollProgress
│       ├── hooks/                # useLiveTasks, useVoiceRecorder, useToasts, ...
│       ├── lib/                  # apiBase, taskAdapter
│       └── firebaseClient.js     # Firebase Web SDK setup
├── package.json                  # Workspace scripts
├── CONTRIBUTING.md               # Contribution guidelines
└── README.md
```

---

## 🚀 Quick Start (Local)

### Prerequisites

- **Node.js 18+**
- A **Firebase project** with **Authentication** and **Firestore** enabled
- A **Gemini API key** ([get a free key](https://aistudio.google.com/app/apikey))

### 1. Clone and install

```bash
git clone https://github.com/your-handle/resq-grid.git
cd resq-grid
npm install
npm --prefix web install
npm --prefix functions install
```

### 2. Configure credentials

| File | Purpose |
|---|---|
| `functions/src/serviceAccountKey.json` | Firebase Admin key — *Project Settings → Service accounts → Generate new private key* |
| `functions/.env` | `GEMINI_API_KEY=your_key` |
| `web/.env.local` | Firebase Web SDK config (see `web/.env.example`) |

> **🔒 Security note:** Never commit credential files. They are already listed in `.gitignore`.

### 3. Start the servers

```bash
# Terminal 1 — Backend API on http://localhost:8787
npm --prefix functions run dev

# Terminal 2 — Frontend app on http://localhost:5173
npm run dev
```

### 4. Seed demo data

```bash
npm --prefix functions run seed
```

This creates:
- **1 Coordinator (Admin)** — `admin@resqgrid.demo` / `ResqGrid!2026`
- **6 Demo Volunteers** across India (tagged `is_seed`, excluded from real matching by default)
- **8 Sample Requests** in `needs_approval`

To wipe and reseed:

```bash
npm --prefix functions run reset
```

---

## 🔌 REST API

All endpoints are served by `functions/src/app.js` (default local base: `http://localhost:8787`).

| Method | Endpoint | Purpose |
|---|---|---|
| `GET`  | `/health` | Service liveness probe |
| `POST` | `/extract-request` | Decode raw text → structured signal, save to Firestore |
| `POST` | `/extract-voice` | Decode base64 WAV audio → structured signal, save to Firestore |
| `POST` | `/match-request` | Run Gemini matcher and assign the best volunteer |
| `POST` | `/approve-request` | Coordinator approves a `needs_approval` signal |
| `POST` | `/approve-all` | Bulk-approve all signals in review |
| `POST` | `/assign-request` | Manual volunteer assignment by coordinator |
| `POST` | `/update-request` | Edit extracted fields (human override) |
| `POST` | `/complete-request` | Mark request completed and free volunteer |
| `POST` | `/reassign-request` | Free volunteer and return signal to `pending` |
| `POST` | `/delete-request` | Delete a signal |
| `POST` | `/accept-mission` | Volunteer accepts → status `dispatched` |
| `POST` | `/decline-mission` | Volunteer declines → return to `pending` |
| `POST` | `/complete-mission` | Volunteer marks mission complete |
| `POST` | `/add-user` | Volunteer self-onboarding (preserves admin role if seeded) |
| `GET`  | `/user/:firebaseUid` | Fetch user profile |
| `GET`  | `/tasks` | List all requests |
| `GET`  | `/volunteers` | List volunteers (supports `?available=true` and `?includeSeed=true`) |

---

## 🔐 Firestore Rules

Live `onSnapshot` listeners require authenticated reads:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /requests/{doc} { allow read: if request.auth != null; }
    match /users/{doc}    { allow read: if request.auth != null; }
  }
}
```

> If Firestore rules block client reads, the frontend automatically falls back to polling `/tasks` every 3 seconds.

---

## 🧪 Notable Design Choices

- **Single-call structured Gemini extraction** — Both text and voice intake use `responseSchema` for guaranteed JSON output without fragile regex parsing or retries.
- **Human-in-the-loop by default** — No distress signal reaches volunteers or appears on the tactical map until a coordinator approves it.
- **Real-time with automatic fallback** — Firestore `onSnapshot` powers instant updates, with silent REST polling fallback if client read rules are restricted.
- **Isolated demo seeding** — Seed volunteers are tagged `is_seed` so production matching ignores them unless Demo Mode explicitly passes `{ includeSeed: true }`.
- **Distance-scored AI matching** — The backend computes haversine distances from volunteers to signals and requires Gemini to output a `"X km away"` rationale.

---

## 🚧 Future Scope

- 📷 **Photo Intake (Gemini Vision)** for automated structural damage assessment
- 📲 **SMS / WhatsApp Intake** via Twilio webhook → `/extract-request`
- 📱 **Mobile-first Volunteer App** with push notifications via FCM
- 📜 **Immutable Audit Log** of every state transition
- 🌐 **Batch Route Optimization** using OR-Tools for multi-stop relief drops
- 🔄 **Offline-first Volunteer Mode** backed by a service worker

---

## 📜 License

[MIT](LICENSE) — Built for rapid emergency coordination.

<div align="center">

*—— built with care for people on their worst day ——*

</div>
