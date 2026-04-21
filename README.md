# 🚩 Red Flag Detector

> Real-time AI-powered vibe analysis. For entertainment only. No cap.

A fullscreen camera web app that detects your face in real-time, then uses Claude AI to generate savage (or funny) red flags about your vibe. Built with React + Vite, face-api.js, Framer Motion, and the Claude API.

---

## ✨ Features

- **Fullscreen camera** — Snapchat/Instagram-style live feed
- **Real-time face tracking** — Glowing animated bounding box follows your face
- **AI red flag generation** — Claude analyzes your vibe and drops 6–7 red flags
- **Brutal Mode 💀** — Toggle between funny and savage AI responses
- **Framer Motion animations** — Flags drop, bounce, and float around your face
- **Share caption** — Copy your exposure to clipboard for posting

---

## 🚀 Quick Start

### 1. Clone / extract the project

```bash
cd red-flag-detector
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your Claude API key

The app calls the Claude API directly from the browser. You need to either:

**Option A — Use a proxy (recommended for production)**

Set up a simple Express proxy (see `proxy-server.js` below) so your API key isn't exposed.

**Option B — Direct browser call (for local dev only)**

The app uses `fetch` to call `https://api.anthropic.com/v1/messages` directly.
You'll need to temporarily allow this by running a local CORS proxy, OR add your key directly in `src/hooks/useClaudeAPI.js`:

```js
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'YOUR_CLAUDE_API_KEY_HERE',   // ← add this line
  'anthropic-version': '2023-06-01',
  'anthropic-dangerous-direct-browser-access': 'true',
},
```

> ⚠️ Never commit your API key to git. Use environment variables for any deployment.

### 4. Run the dev server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

> **Important:** Camera access requires HTTPS or localhost. The Vite dev server on localhost works fine.

---

## 📁 Project Structure

```
red-flag-detector/
├── src/
│   ├── App.jsx                    # Main orchestrator (state machine)
│   ├── main.jsx                   # React entry point
│   ├── index.css                  # Global styles + Tailwind
│   ├── hooks/
│   │   ├── useCamera.js           # getUserMedia + frame capture
│   │   ├── useFaceDetection.js    # face-api.js TinyFaceDetector loop
│   │   └── useClaudeAPI.js        # Claude API + prompt logic
│   └── components/
│       ├── CameraFeed.jsx         # Live video + scan sweep overlay
│       ├── FaceOverlay.jsx        # Glowing animated bounding box
│       ├── RedFlagAnimation.jsx   # Framer Motion flag drop animations
│       ├── ResultPanel.jsx        # Bottom sheet with flags list
│       ├── TopBar.jsx             # App title + brutal mode toggle
│       ├── BottomControls.jsx     # Scan button + status feedback
│       └── PermissionScreen.jsx   # Camera permission / error state
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🧠 App State Machine

```
init → live → scanning → result
              ↑__________________↓ (rescan)
```

| State      | What's happening                          |
|------------|-------------------------------------------|
| `init`     | Requesting camera permission              |
| `live`     | Camera running, face detection active     |
| `scanning` | Frame frozen, Claude API call in flight   |
| `result`   | Flags shown, result panel visible         |

---

## 🎭 AI Modes

### Normal Mode 😌
- Tone: funny, relatable, Gen-Z
- Flags: 6 per scan
- Examples: "Replies with 'k' to a paragraph", "Has unread emails from 2021"

### Brutal Mode 💀
- Tone: savage, chaotic, unhinged
- Flags: 7 per scan  
- Examples: "Their situationship has a situationship", "Would ghost a ghost"

---

## 🔧 Customization

### Change detection speed
In `src/hooks/useFaceDetection.js`:
```js
const DETECTION_INTERVAL = 300 // ms — lower = faster, higher = less CPU
```

### Change AI model
In `src/hooks/useClaudeAPI.js`:
```js
model: 'claude-opus-4-5', // more powerful but slower
```

### Change flag count
Edit the prompts in `useClaudeAPI.js` — change "exactly 6" / "exactly 7" to any number.

---

## 🌐 Face Detection Models

face-api.js models are loaded from the official CDN:
```
https://justadudewhohacks.github.io/face-api.js/models
```

Models load on first run (~2MB). After that they're cached by the browser.

If you prefer to host models locally:
1. Download from https://github.com/justadudewhohacks/face-api.js/tree/master/weights
2. Place in `/public/models/`
3. Change `MODELS_URL` in `useFaceDetection.js` to `'/models'`

---

## 📱 Mobile

The app works on mobile browsers (Chrome/Safari) with these notes:
- iOS Safari requires user gesture before camera starts
- Use HTTPS for camera on mobile (not just localhost)
- For mobile deploy, use Vercel/Netlify with HTTPS

---

## ⚠️ Disclaimer

This app is **for entertainment purposes only**.
- No real personality judgments are made
- No data is stored or transmitted (except to Claude API for flag generation)
- Camera feed never leaves your device
- Red flags are randomly generated for comedic effect

---

## 🛠 Build for Production

```bash
npm run build
npm run preview
```

Output goes to `/dist` — deploy anywhere static (Vercel, Netlify, GitHub Pages).

Remember to handle your API key securely via a backend proxy in production!
