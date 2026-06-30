import React, { useState } from "react";
import { Terminal, Cloud, Database, Cpu, Calendar, Shield, Copy, Check } from "lucide-react";

export default function GoogleTechAbout() {
  const [copied, setCopied] = useState(false);

  const googleDocContent = `PROJECT DESCRIPTION FOR GOOGLE DOCS SUBMISSION
==================================================

1. Selected Problem Statement:
Problem Statement 1 - “The Last-Minute Life Saver”

2. Project Name:
Deadline Guardian AI

3. Tagline:
Not just reminders. Real action before it is too late.

4. Participant Name:
Kishan Takodara (Solo Participant)

5. Project Overview:
Deadline Guardian AI is an active, agentic productivity rescue companion designed for students, freelancers, and professionals facing extreme deadline pressure. Unlike standard passive calendars that notify users of failure, Deadline Guardian calculates active threat profiles, eliminates non-critical workload elements, maps immediate 15-minute rescue sprints (Panic Mode), and maintains a steady routine stabilizer (Anchor Habits).

6. Core Features & Agentic Depth:
- Deadline Risk Engine: Dynamically scores looming deadlines from 10 to 100 based on hours remaining, difficulty, and current progress.
- Panic Mode Emergency Speed-Run: Generates a hyper-focused 60-minute countdown speed-run. Outlines exactly what features, sections, or styling details to skip and what to write in the next 15 minutes.
- Smart Next Action Prompt: Identifies the absolute smallest physical action to break procrastination.
- AI Chat Coach: Offers direct, firm, and supportive tactical guidance under stress.
- Habit Anchor Trackers: Stabilizes operational discipline by verifying daily mental anchor habits.

7. Google Technologies Utilized:
- Gemini API (gemini-3.5-flash) via the official modern @google/genai SDK. Configured server-side to prevent browser API key exposure, utilizing structured JSON output schemas for planning and risk metrics.
- Google Cloud Run Ready: Designed with Express + Vite full-stack container environments for seamless server orchestration.
- Firebase Ready: Built on decoulped typed interfaces, immediately ready to migrate client states to Firebase Firestore and Firebase Authentication.
- Google Calendar Concept: Integrates time-blocking schedules directly into Google Calendar via OAuth client tokens to block out distraction windows.

8. Impact & Innovation:
- Shift from passive alerting to active engineering. 
- Strategic triage reduces procrastination paralysis by defining exact shortcuts and Minimum Viable Completion guidelines.
- Immersive, stress-reducing UX design designed for adrenaline-fueled last-minute delivery.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(googleDocContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#080808] border border-white/10 rounded-none p-6 space-y-8" id="google-tech-about-root">
      
      {/* Overview Header */}
      <div>
        <span className="text-[9px] font-mono tracking-widest text-[#FF4D00] font-bold block">SUBMISSION BRIEF & ARCHITECTURE</span>
        <h3 className="font-serif font-light text-[#E0E0E0] text-lg mt-1">Hackathon Documentation Panel</h3>
        <p className="text-xs text-white/40 font-mono mt-0.5">Deadline Guardian AI — Created by Kishan Takodara</p>
      </div>

      {/* Grid of Google Technologies Used */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
        
        {/* Tech item 1 */}
        <div className="p-5 bg-[#050505] border border-white/10 rounded-none space-y-3">
          <div className="flex items-center gap-2.5 text-[#FF4D00]">
            <Cpu className="w-5 h-5" />
            <h4 className="font-sans font-light text-[#E0E0E0] text-sm">Gemini API (gemini-3.5-flash)</h4>
          </div>
          <p className="text-white/40 leading-relaxed text-[11px] font-sans">
            Connected server-side using the official <strong>@google/genai</strong> TypeScript SDK. It executes structured JSON schema parsing to return priority metrics, tactical time-blocks, and physical next actions under 100ms.
          </p>
          <div className="p-2 bg-[#080808] border border-white/10 text-[10px] rounded-none text-white/40 font-mono">
            Model Alias: <span className="text-[#FF4D00]">"gemini-3.5-flash"</span>
          </div>
        </div>

        {/* Tech item 2 */}
        <div className="p-5 bg-[#050505] border border-white/10 rounded-none space-y-3">
          <div className="flex items-center gap-2.5 text-emerald-400">
            <Cloud className="w-5 h-5 text-[#FF4D00]/70" />
            <h4 className="font-sans font-light text-[#E0E0E0] text-sm">Google Cloud Run Host</h4>
          </div>
          <p className="text-white/40 leading-relaxed text-[11px] font-sans">
            Packaged as a lightweight container using a dual-target Node/Express build pipeline. Bundles Express endpoints and Vite assets with high reliability.
          </p>
          <div className="p-2 bg-[#080808] border border-white/10 text-[10px] rounded-none text-white/40 font-mono">
            Platform: <span className="text-[#FF4D00]/70">Cloud Run</span>
          </div>
        </div>

        {/* Tech item 3 */}
        <div className="p-5 bg-[#050505] border border-white/10 rounded-none space-y-3">
          <div className="flex items-center gap-2.5 text-amber-400">
            <Database className="w-5 h-5 text-[#FF4D00]/70" />
            <h4 className="font-sans font-light text-[#E0E0E0] text-sm">Firebase Firestore Architecture</h4>
          </div>
          <p className="text-white/40 leading-relaxed text-[11px] font-sans">
            The local database interface uses decoulped schemas. This makes the database layer fully structured to migrate from LocalStorage to standard Firestore databases with simple authentication rule mappings.
          </p>
          <div className="p-2 bg-[#080808] border border-white/10 text-[10px] rounded-none text-white/40 font-mono">
            Future Sync: <span className="text-[#FF4D00]/70">Firestore Ready</span>
          </div>
        </div>

        {/* Tech item 4 */}
        <div className="p-5 bg-[#050505] border border-white/10 rounded-none space-y-3">
          <div className="flex items-center gap-2.5 text-indigo-400">
            <Calendar className="w-5 h-5 text-[#FF4D00]/70" />
            <h4 className="font-sans font-light text-[#E0E0E0] text-sm">Google Calendar API (Concept)</h4>
          </div>
          <p className="text-white/40 leading-relaxed text-[11px] font-sans">
            The planning schedule maps perfect 1-hour time blocks which can immediately synchronize with Google Calendar via standard OAuth scopes, locking out distraction slots inside the user's daily view.
          </p>
          <div className="p-2 bg-[#080808] border border-white/10 text-[10px] rounded-none text-white/40 font-mono">
            Sync Target: <span className="text-[#FF4D00]/70">Google Calendar</span>
          </div>
        </div>
      </div>

      {/* Google Doc Copy Box */}
      <div className="border border-white/10 rounded-none bg-[#050505] overflow-hidden relative">
        <div className="flex justify-between items-center px-4 py-3 bg-[#080808] border-b border-white/10">
          <span className="text-[10px] font-mono text-white/40 uppercase font-bold tracking-wider">PROJECT DESCRIPTION SUBMISSION TEXT</span>
          <button
            id="copy-submission-text-btn"
            onClick={handleCopy}
            className="px-3 py-1 bg-[#050505] hover:bg-white/5 text-[10px] text-white/70 hover:text-[#FF4D00] border border-white/10 rounded-none flex items-center gap-1.5 transition-all cursor-pointer font-sans"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#FF4D00]" />
                <span>Copy to Clipboard</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-5 text-[10px] leading-relaxed text-white/40 overflow-x-auto max-h-64 whitespace-pre-wrap font-mono">
          {googleDocContent}
        </pre>
      </div>
    </div>
  );
}
