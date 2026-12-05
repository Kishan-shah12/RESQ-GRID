<div align="center">

# ♿ Accessibility

*Multilingual intake, multimodal voice input, and high-contrast visual telemetry in **RESQ GRID**.*

[![Back to README](https://img.shields.io/badge/←_Back_to-README-00ff88?style=flat-square)](../README.md)

</div>

---

## 1. Language & Input Inclusivity

During emergencies, affected individuals may not speak English or be able to type easily:

- **Multilingual Distress Intake**: `IntakeSection.jsx` supports **Auto-detect** plus explicit selection for **English (`en`)**, **Español (`es`)**, **हिन्दी (`hi`)**, **Français (`fr`)**, **Português (`pt`)**, and **العربية (`ar`)**.
- **Automatic English Normalization**: Gemini detects the ISO 639-1 language code and generates a concise English summary (`description_en`) so coordinators can triage any language immediately.
- **Voice-First Option**: Users who cannot type can record spoken distress messages directly in the browser via `useVoiceRecorder.js`, with a live audio visualizer and one-click decoding.

---

## 2. Visual Hierarchy & Contrast

- **High-Contrast Dark Command UI**: Defined in `web/src/styles/tokens.css`, primary text (`#e5e5e5`) sits on deep neutral surfaces (`#0a0a0a`, `#141414`, `#1a1a1a`) for clear readability under low-light or high-stress conditions.
- **Distinct Urgency & Status Cues**: Critical/High (`#ff3333`), Medium (`#ffaa00`), Low (`#00cc66`), and Primary Accent (`#00ff88`) pair color coding with explicit text badges (`category`, `urgency`, `language`) so status is never conveyed by color alone.
- **Readable Typography**: Pairs `Inter` for body/UI copy with `JetBrains Mono` for structured telemetry, coordinates, and timestamps.

---

## 3. Semantic & Keyboard-Friendly Controls

- Standard HTML `<button type="button">`, `<form>`, `<label>`, and `<input>` elements are used across authentication (`AuthPage.jsx`), intake (`IntakeSection.jsx`), and navigation (`Navbar.jsx`).
- Smooth scroll targets (`HeroSection.jsx`) and clear toast notifications (`ToastContainer.jsx`) provide immediate feedback on state transitions.
