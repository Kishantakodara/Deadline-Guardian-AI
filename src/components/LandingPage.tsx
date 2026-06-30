import React from "react";
import { Shield, Zap, Sparkles, Clock, AlertTriangle, MessageSquare, Terminal, Cloud, Database } from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="bg-[#050505] text-[#E0E0E0] min-h-screen flex flex-col selection:bg-[#FF4D00] selection:text-white" id="landing-page-root">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4" id="landing-header">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FF4D00]/10 rounded-xl border border-[#FF4D00]/30 text-[#FF4D00]">
              <Shield className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="font-serif font-light tracking-tight text-xl text-white">DEADLINE <span className="text-[#FF4D00]">GUARDIAN</span> AI</h1>
              <p className="font-mono text-[10px] text-white/40 tracking-widest">THE LAST-MINUTE LIFE SAVER</p>
            </div>
          </div>
          <button 
            id="start-rescue-btn-header"
            onClick={onStart}
            className="px-4 py-2 text-xs font-bold bg-[#FF4D00] hover:bg-[#FF4D00]/80 text-white rounded-xl transition-all shadow-[0_0_15px_rgba(255,77,0,0.4)] border border-[#FF4D00]/30 cursor-pointer"
          >
            Launch Tactical Dashboard
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-6 border-b border-white/10" id="hero-section">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF4D00]/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF4D00]/10 border border-[#FF4D00]/30 rounded-full text-[#FF4D00] font-mono text-xs mb-6">
            <Zap className="w-3.5 h-3.5" />
            VIBE2SHIP HACKATHON ENTRY — PROBLEM STATEMENT 1
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif font-light text-white leading-[1.1] mb-6 italic">
            Not Just Reminders. <br />
            <span className="text-[#FF4D00]">
              Real Action Before It's Too Late.
            </span>
          </h2>
          
          <p className="text-base md:text-xl text-white/40 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Passive alarms don't write papers or fix bugs. <strong>Deadline Guardian AI</strong> is a full-stack, AI-driven productivity rescue engine that turns looming panic into structured focus.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              id="start-rescue-btn-hero"
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-4 bg-[#FF4D00] hover:bg-[#FF4D00]/80 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(255,77,0,0.4)] border border-[#FF4D00]/30 text-sm cursor-pointer"
            >
              Start Planning Now
            </button>
            <a 
              href="#problem-statement"
              className="w-full sm:w-auto px-6 py-4 bg-[#080808] hover:bg-white/5 text-white/70 font-medium rounded-xl transition-all border border-white/10 text-sm text-center"
            >
              Learn the Science
            </a>
          </div>
        </div>
      </section>

      {/* Problem & Solution Comparison */}
      <section id="problem-statement" className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-white/10">
        <div className="flex flex-col justify-center">
          <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-2">The Pain Point</h3>
          <h4 className="text-2xl md:text-3xl font-serif font-light text-white mb-6">The Procrastination Spiral</h4>
          <p className="text-white/40 leading-relaxed mb-6 font-light">
            Standard task managers wait silently until you miss a deadline, leaving you with nothing but guilt. They assume you have infinite time, infinite mental energy, and a clear environment. When deadlines loom, panic paralyzes you.
          </p>
          <div className="space-y-4 font-mono text-xs text-white/40 bg-[#080808] p-5 rounded-2xl border border-white/10">
            <div className="flex gap-2">
              <span className="text-[#FF4D00]">✗</span>
              <span>"Your final project is due in 2 hours." (Too passive, high anxiety)</span>
            </div>
            <div className="flex gap-2">
              <span className="text-[#FF4D00]">✗</span>
              <span>"You have 45 items on your general list." (Overwhelming)</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white/5 border border-white/10 p-8 rounded-3xl relative">
          <div className="absolute -top-3 left-6 px-4 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 font-mono text-xs font-bold tracking-widest">
            THE DEADLINE GUARDIAN WAY
          </div>
          <h3 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-2">The Solution</h3>
          <h4 className="text-2xl md:text-3xl font-serif font-light text-white mb-6">Active Strategic Rescue</h4>
          <p className="text-white/40 leading-relaxed mb-6 font-light">
            We calculate your risk index based on deadline proximity, difficulty, and current progress. If things turn critical, we outline exactly what to skip, what to focus on, and generate an immediate emergency speed-run schedule.
          </p>
          <div className="space-y-4 font-mono text-xs text-emerald-400 bg-emerald-950/20 p-5 rounded-2xl border border-emerald-500/20">
            <div className="flex gap-2">
              <span className="text-emerald-500">✓</span>
              <span>"AI Priority Score: 98. Trigger Panic Mode for a 15-minute skeleton code sprint."</span>
            </div>
            <div className="flex gap-2">
              <span className="text-emerald-500">✓</span>
              <span>"Minimum Viable Completion: Skip CSS layout, compile core functions first."</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Feature Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center border-b border-white/10" id="features">
        <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-2">System Capabilities</h3>
        <h4 className="text-3xl font-serif font-light text-white mb-12">Tactical Tools Built for the Edge</h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1 */}
          <div className="bg-white/5 border border-white/10 hover:border-[#FF4D00]/30 p-6 rounded-2xl transition-all group">
            <div className="p-3 bg-[#FF4D00]/10 text-[#FF4D00] rounded-xl w-fit mb-4 group-hover:bg-[#FF4D00] group-hover:text-white transition-all">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h5 className="font-serif text-white text-lg mb-2">Panic Mode Sprint</h5>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              When a deadline is dangerously close, press Panic Mode to generate a step-by-step emergency speed-run, defining the exact path to submission in 15-minute focus intervals.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 border border-white/10 hover:border-yellow-500/30 p-6 rounded-2xl transition-all group">
            <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-xl w-fit mb-4 group-hover:bg-yellow-500 group-hover:text-black transition-all">
              <Clock className="w-6 h-6" />
            </div>
            <h5 className="font-serif text-white text-lg mb-2">Deadline Risk Engine</h5>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Computes real-time dynamic AI Priority Scores from 0 to 100 based on estimated complexity, current progress, importance, and remaining hours. Know instantly what is at risk.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 border border-white/10 hover:border-emerald-500/30 p-6 rounded-2xl transition-all group">
            <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl w-fit mb-4 group-hover:bg-emerald-500 group-hover:text-black transition-all">
              <Sparkles className="w-6 h-6" />
            </div>
            <h5 className="font-serif text-white text-lg mb-2">Smart Next Action Planner</h5>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              We slice big tasks into minimal, time-blocked structures. Learn exactly what visual fluff, secondary features, or styling components to skip if you are short on time.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white/5 border border-white/10 hover:border-indigo-500/30 p-6 rounded-2xl transition-all group">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl w-fit mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-all">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h5 className="font-serif text-white text-lg mb-2">AI Tactical Coach</h5>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Stressed out? Chat with your strategic companion. Tell them: "I have only 2 hours left, guide me." Get concise, encouraging, and firm directives to lock in and submit.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-white/5 border border-white/10 hover:border-blue-500/30 p-6 rounded-2xl transition-all group">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl w-fit mb-4 group-hover:bg-blue-500 group-hover:text-white transition-all">
              <Clock className="w-6 h-6" />
            </div>
            <h5 className="font-serif text-white text-lg mb-2">Context-Aware Alerts</h5>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Forget boring reminders. Our simulated smart alerts give physical commands: "Your project is due in 3 hours. Write the first paragraph draft now."
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-white/5 border border-white/10 hover:border-teal-500/30 p-6 rounded-2xl transition-all group">
            <div className="p-3 bg-teal-500/10 text-teal-400 rounded-xl w-fit mb-4 group-hover:bg-teal-500 group-hover:text-black transition-all">
              <Zap className="w-6 h-6" />
            </div>
            <h5 className="font-serif text-white text-lg mb-2">Habit Anchor Cues</h5>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Track daily streaks and clear critical mini-habits to stay structured under extreme pressure. Receive brief daily feedback to build consistency.
            </p>
          </div>
        </div>
      </section>

      {/* Google Tech Stack Section */}
      <section className="py-20 px-6 bg-white/5 border-b border-white/10" id="google-tech">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-2">Built With Google Ecosystem</h3>
            <h4 className="text-3xl font-serif font-light text-white">Advanced Developer Engineering</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-4 text-[#FF4D00]">
                <Terminal className="w-5 h-5" />
                <h5 className="font-bold text-white">Gemini API & SDK</h5>
              </div>
              <p className="text-white/40 text-xs leading-relaxed font-light">
                Utilizes the official modern <strong>@google/genai</strong> SDK server-side (using <strong>gemini-3.5-flash</strong>) with structured JSON response schemas for millisecond-latency planning, priority score evaluations, and live chat coaching.
              </p>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-4 text-emerald-500">
                <Cloud className="w-5 h-5" />
                <h5 className="font-bold text-white">Google Cloud Server</h5>
              </div>
              <p className="text-white/40 text-xs leading-relaxed font-light">
                Engineered with dual environment compatibility, ready for zero-downtime containerized deployments on <strong>Google Cloud Run</strong> with full-stack Node.js Express servers.
              </p>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-4 text-amber-500">
                <Database className="w-5 h-5" />
                <h5 className="font-bold text-white">Firebase Ready</h5>
              </div>
              <p className="text-white/40 text-xs leading-relaxed font-light">
                A decoupled data schema utilizing typed models. It can transition immediately from client-side LocalStorage to standard <strong>Firebase Firestore</strong> databases with security rule overlays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 text-center bg-[#0A0A0A] text-white/40 font-mono text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            &copy; 2026 Deadline Guardian AI. Created by Kishan Takodara.
          </div>
          <div>
            Coding Ninjas x Google for Developers — Vibe2Ship Hackathon
          </div>
        </div>
      </footer>
    </div>
  );
}
