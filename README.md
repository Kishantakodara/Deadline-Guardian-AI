# Deadline Guardian AI 🛡️
> **Not just reminders. Real action before it is too late.**

**Deadline Guardian AI** is an AI-powered, agentic productivity rescue companion engineered for the **Vibe2Ship Hackathon by Coding Ninjas x Google for Developers**. It targets **Problem Statement 1: "The Last-Minute Life Saver"**, shifting the productivity paradigm from passive notifications to structured, high-intensity emergency triage.

---

## 🚀 Live Demo & Repository Details
* **Solo Participant:** Kishan Takodara
* **Target Problem:** Procrastination Paralysis and Missed Deadlines (Problem Statement 1)
* **Backend Model:** Gemini 3.5 Flash (`gemini-3.5-flash`) via modern `@google/genai` SDK

---

## ⚙️ Core Technical Architecture & Features
1. **Landing Page**: Immersive, dark-themed dashboard overview explaining Problem Statement 1 and Google Technologies used.
2. **Dashboard Console**: Direct high-level summary of active tasks, completed benchmarks, critical risks, and Today's Recommended AI Focus.
3. **Deadline Risk Engine**: A server-side algorithm calculating an AI Priority Score from 10 to 100 and rating threat levels (Low, Medium, High, Critical) based on estimated complexity, remaining hours, and current progress.
4. **Panic Mode (Flagship Feature)**: Initiates a hyper-focused 60-minute countdown speed-run. Formulates exactly what sections/features to ignore (Skips), what minimal draft must contain to receive passing credit (MVCP), what to do in the next 15 minutes, and computes a Survival Confidence Coefficient.
5. **AI Strategic Planner**: Maps steps and time-blocked calendar schedules.
6. **Habit Anchor Routine tracker**: Safeguards focus consistency through streaks and routine stabilizers.
7. **AI Chat Coach**: An encouraging and firm tactical coach answering stressful user queries (e.g., *"What should I do right now?"*).
8. **Google Ecosystem Transparency**: Deep, direct architectural metrics documented right inside the dashboard.

---

## 📂 Project Directory Structure
```bash
/
├── .env.example            # Environment configurations (GEMINI_API_KEY)
├── .gitignore              # Standard git exclusion patterns
├── index.html              # HTML DOM entrance
├── metadata.json           # AI Studio capability descriptions
├── package.json            # Managed scripts (Express + Vite)
├── server.ts               # Custom full-stack Node/Express server & Gemini API proxy
├── tsconfig.json           # TS compiling parameters
├── vite.config.ts          # Vite build alias parameters
└── src/
    ├── App.tsx             # State coordinator & Tab router
    ├── index.css           # Global typography & Tailwind import
    ├── main.tsx            # DOM mounting root
    ├── types.ts            # Full-stack data structures
    └── components/
        ├── LandingPage.tsx       # Hackathon landing header & features
        ├── DashboardGrid.tsx     # Metrics, Focus & timeline ticker
        ├── TaskList.tsx          # Dynamic filtering & progress sliders
        ├── AddTaskModal.tsx      # Multi-attribute deadline configuration
        ├── AiPlannerView.tsx     # Step-by-step action guides & skips
        ├── PanicModeOverlay.tsx  # Countdown, confidence meters & emergency sprint checks
        ├── HabitTracker.tsx      # Anchor habit routines & streaks
        └── GoogleTechAbout.tsx   # Google technology descriptions & Submission Google Doc text
```

---

## 🛠️ Local Development & Running Guide

### 1. Prerequisites
Ensure you have **Node.js (v18+)** and **npm** installed on your workstation.

### 2. Configure Environment Secrets
Create a `.env` file at the root level (copied from `.env.example`):
```env
# Acquire your API Key from Google AI Studio (https://aistudio.google.com/)
GEMINI_API_KEY="AI_STUDIO_API_KEY_HERE"

# Local Server URL
APP_URL="http://localhost:3000"
```

### 3. Installation
Install all dependencies (configured in `package.json`):
```bash
npm install
```

### 4. Running Dev Server
Run the unified full-stack dev script (Node server with Vite middleware):
```bash
npm run dev
```
Open your browser to `http://localhost:3000`.

### 5. Compiling & Production Build
To bundle assets and compile typescript into a single self-contained backend file:
```bash
npm run build
```
This produces:
- `dist/` containing optimized client-side static assets.
- `dist/server.cjs` representing the compiled CJS Express server.

### 6. Start Production Server
Launch the compiled production applet:
```bash
npm run start
```

---

## ☁️ Google Cloud Deployment Instructions (Step-by-Step)

### Option A: Deployed on Google Cloud Run (Recommended for MVP)
Google Cloud Run is a fully managed serverless platform that automatically scales containerized applications.

1. **Install Google Cloud SDK**:
   Follow instructions to install the `gcloud` CLI.
2. **Authorize and Configure Projects**:
   ```bash
   gcloud auth login
   gcloud config set project [YOUR_PROJECT_ID]
   ```
3. **Build and Deploy directly from Source**:
   Because our codebase contains a compliant full-stack server listening on `0.0.0.0:3000`, Google Cloud can containerize and deploy our source with a single command:
   ```bash
   gcloud run deploy deadline-guardian \
     --source . \
     --port 3000 \
     --env-vars GEMINI_API_KEY="[YOUR_AI_STUDIO_SECRET_KEY]" \
     --allow-unauthenticated \
     --region us-central1
   ```
4. **Access Live URL**:
   The terminal will print your secure URL (e.g., `https://deadline-guardian-xxx.run.app`).

---

## 🏆 Solo Hackathon Presentation Talking Points
When pitching to the Vibe2Ship judges, center your talking points on:
* **The Active Solution Concept**: Describe how Deadline Guardian AI goes beyond passive reminders by actively helping users take meaningful action through *Emergency Speed-Runs (Panic Mode)*.
* **The "Skips" Triage**: Emphasize how defining exactly what visual fluff or secondary features to ignore reduces procrastination paralysis.
* **Modern Google Tech Stack**: Highlight the server-side integration of the new **@google/genai** SDK using **gemini-3.5-flash** for extreme latency reduction and bulletproof API Key security (keys never exposed to client bundles).
* **Survival Confidence Score**: Illustrate how calculating success feasibility boosts confidence and breaks anxiety loops.
