import React, { useState, useEffect } from "react";
import { Task } from "../types";
import { ShieldAlert, AlertTriangle, PlayCircle, Loader2, Zap, Flame, Compass, CheckSquare, RefreshCw } from "lucide-react";

interface PanicModeOverlayProps {
  task: Task;
  onGeneratePanic: (taskId: string) => Promise<void>;
  onClose: () => void;
}

export default function PanicModeOverlay({ task, onGeneratePanic, onClose }: PanicModeOverlayProps) {
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hrs: 0, mins: 0, secs: 0 });
  const [loadingMessage, setLoadingMessage] = useState("");

  const loadingLines = [
    "Diverting all resources to secondary tactical power lines...",
    "Bypassing conventional project guidelines...",
    "Scanning dataset for minimum submission requirements...",
    "Constructing immediate 15-minute focus checklist...",
    "Calculating final survival confidence coefficient..."
  ];

  // Rotate loading lines
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      let step = 0;
      setLoadingMessage(loadingLines[0]);
      interval = setInterval(() => {
        step = (step + 1) % loadingLines.length;
        setLoadingMessage(loadingLines[step]);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Live countdown timer ticking to the second
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const deadline = new Date(task.deadline).getTime();
      const diff = deadline - now;

      if (diff <= 0) {
        setTimeLeft({ hrs: 0, mins: 0, secs: 0 });
        return;
      }

      const hrs = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hrs, mins, secs });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [task.deadline]);

  const handlePanicInitiation = async () => {
    setLoading(true);
    try {
      await onGeneratePanic(task.id);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const hasPanicPlan = !!task.panicPlan;

  return (
    <div className="fixed inset-0 bg-[#050505]/95 backdrop-blur-md z-50 overflow-y-auto flex items-center justify-center p-4 md:p-6" id="panic-mode-overlay-bg">
      <div className="bg-[#080808] border border-[#FF4D00]/30 w-full max-w-5xl rounded-none overflow-hidden shadow-[0_0_50px_rgba(255,77,0,0.1)] relative" id="panic-mode-container">
        
        {/* Pulsing intense ambient glow behind */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FF4D00]/5 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Top Header Grid */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#FF4D00]/10 bg-[#FF4D00]/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FF4D00] text-[#050505] rounded-none shadow-[0_0_15px_rgba(255,77,0,0.5)] animate-pulse">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif font-light tracking-tight text-xl text-[#E0E0E0]">PANIC RESCUE SHELTER ACTIVE</h1>
              <p className="font-mono text-[9px] text-[#FF4D00] tracking-widest font-bold">EMERGENCY PROTOCOL MODE</p>
            </div>
          </div>
          <button
            id="close-panic-mode-btn"
            onClick={onClose}
            className="px-4 py-2 bg-[#050505] hover:bg-[#FF4D00]/10 border border-white/10 hover:border-[#FF4D00]/30 text-xs font-mono text-white/40 hover:text-[#FF4D00] rounded-none transition-all cursor-pointer"
          >
            Deactivate Protocol
          </button>
        </div>

        {loading ? (
          <div className="py-24 text-center flex flex-col items-center justify-center gap-5" id="panic-loading-container">
            <Loader2 className="w-16 h-16 text-[#FF4D00] animate-spin" />
            <h4 className="font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-bold">EMERGENCY GENERATION PROTOCOLS ACTIVE</h4>
            <p className="text-sm font-sans text-white/70 max-w-md">{loadingMessage}</p>
          </div>
        ) : !hasPanicPlan ? (
          <div className="py-20 px-6 max-w-xl mx-auto text-center space-y-8" id="panic-uninitialized">
            <div className="p-4 bg-[#FF4D00]/10 border border-[#FF4D00]/20 rounded-none inline-block text-[#FF4D00] animate-bounce">
              <AlertTriangle className="w-10 h-10" />
            </div>
            <div className="space-y-3">
              <h3 className="font-serif font-light text-2xl text-[#E0E0E0]">Emergency Blueprint Request</h3>
              <p className="text-xs text-white/40 leading-relaxed font-sans">
                Initiate raw emergency logic. Gemini will generate a rapid 60-minute speed-run specifically calculated to strip out all non-essential workload features and bypass procrastination blockers.
              </p>
            </div>
            <button
              id="initiate-panic-mode-btn"
              onClick={handlePanicInitiation}
              className="w-full py-4 bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white font-sans text-sm tracking-wide rounded-none transition-all shadow-[0_0_20px_rgba(255,77,0,0.4)] flex items-center justify-center gap-2 cursor-pointer border border-[#FF4D00]/50"
            >
              <Zap className="w-4 h-4 animate-bounce" /> ENGAGE EMERGENCY PLANNER
            </button>
          </div>
        ) : (
          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 text-xs font-mono text-white/70" id="panic-active-dashboard">
            
            {/* Left Column: Live Chronometer Timer & Stats Block */}
            <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
              
              {/* Actual Chronometer Countdown Block */}
              <div className="bg-[#FF4D00]/5 border border-[#FF4D00]/20 p-6 rounded-none text-center space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#FF4D00]/5 blur-xl rounded-full"></div>
                <span className="text-[9px] tracking-widest text-[#FF4D00] font-bold block">T-MINUS SUBMISSION TICKER</span>
                <div className="flex justify-center items-center gap-2">
                  <div className="text-3xl md:text-4xl font-sans font-light text-[#E0E0E0] bg-[#050505] px-3 py-2 border border-white/10 rounded-none min-w-[60px]">
                    {String(timeLeft.hrs).padStart(2, "0")}
                  </div>
                  <span className="text-xl font-bold text-[#FF4D00] animate-pulse">:</span>
                  <div className="text-3xl md:text-4xl font-sans font-light text-[#E0E0E0] bg-[#050505] px-3 py-2 border border-white/10 rounded-none min-w-[60px]">
                    {String(timeLeft.mins).padStart(2, "0")}
                  </div>
                  <span className="text-xl font-bold text-[#FF4D00] animate-pulse">:</span>
                  <div className="text-3xl md:text-4xl font-sans font-light text-[#E0E0E0] bg-[#050505] px-3 py-2 border border-white/10 rounded-none min-w-[60px]">
                    {String(timeLeft.secs).padStart(2, "0")}
                  </div>
                </div>
                <span className="text-[10px] text-white/40 block font-sans">Actual hours, minutes, and seconds remaining.</span>
              </div>

              {/* Survival Confidence Level Block */}
              <div className="bg-[#050505] border border-white/10 p-6 rounded-none space-y-4">
                <span className="text-[9px] tracking-widest text-white/40 font-bold block">AI SURVIVAL PROBABILITY</span>
                <div className="flex items-center justify-between gap-4">
                  <div className="relative flex items-center justify-center">
                    {/* Fake Gauge Circle visual representation */}
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="transparent" />
                      <circle cx="32" cy="32" r="28" stroke="#FF4D00" strokeWidth="6" fill="transparent" 
                        strokeDasharray={175} 
                        strokeDashoffset={175 - (175 * (task.panicPlan?.confidenceScore || 80)) / 100} 
                      />
                    </svg>
                    <span className="absolute text-sm font-bold text-[#E0E0E0] font-sans">{task.panicPlan?.confidenceScore || 80}%</span>
                  </div>
                  <div>
                    <h5 className="font-sans text-[#E0E0E0]">Feasible Rate</h5>
                    <p className="text-[10px] text-white/40 leading-normal mt-0.5">Assumes immediate application of the directives list.</p>
                  </div>
                </div>
              </div>

              {/* Criticality Warning */}
              <div className="bg-[#FF4D00]/5 border border-[#FF4D00]/20 p-5 rounded-none">
                <span className="text-[#FF4D00] font-bold block mb-1">🔥 THREAT ASSESSMENT:</span>
                <p className="text-white/70 leading-relaxed text-[11px] font-sans">
                  {task.panicPlan?.criticality || "SEVERE TIMEFRAME CONSTRAINT - EXACT RESCUE COMPLIANCE MODE REQUIRED."}
                </p>
              </div>
            </div>

            {/* Right Column: High Velocity Action checklists & shortcuts */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* 15 Minute micro-action */}
              <div className="p-5 bg-[#FF4D00]/5 border border-[#FF4D00]/20 rounded-none space-y-2">
                <div className="flex items-center gap-2 text-[#FF4D00]">
                  <Flame className="w-4 h-4" />
                  <h4 className="font-sans font-light text-sm text-[#E0E0E0]">IMMEDIATE NEXT 15 MINUTES</h4>
                </div>
                <p className="text-white/70 text-xs leading-relaxed font-sans">
                  {task.panicPlan?.next15Minutes}
                </p>
              </div>

              {/* Emergency checklist */}
              <div className="bg-[#050505] border border-white/10 p-5 rounded-none space-y-3">
                <div className="flex items-center gap-2 text-[#E0E0E0] border-b border-white/10 pb-2">
                  <CheckSquare className="w-4 h-4 text-white/40" />
                  <h4 className="font-sans font-light text-xs text-[#E0E0E0]">EMERGENCY OPERATIONS DIRECTIVES</h4>
                </div>
                <div className="space-y-3">
                  {task.panicPlan?.emergencyPlan.map((item, idx) => (
                    <div key={idx} className="flex gap-3 leading-relaxed">
                      <span className="text-[#FF4D00] font-bold text-sm shrink-0">🚨</span>
                      <span className="text-white/70 text-xs font-sans">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shortcuts and Minimum draft parameters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-[#050505] border border-white/10 rounded-none space-y-2">
                  <div className="flex items-center gap-2 text-[#E0E0E0]">
                    <Compass className="w-4.5 h-4.5 text-white/40" />
                    <h5 className="font-sans text-[#E0E0E0] text-xs">Fastest Path Hack</h5>
                  </div>
                  <p className="text-white/40 leading-relaxed text-[11px] font-sans">
                    {task.panicPlan?.fastestPath}
                  </p>
                </div>

                <div className="p-5 bg-[#050505] border border-white/10 rounded-none space-y-2">
                  <div className="flex items-center gap-2 text-[#E0E0E0]">
                    <CheckSquare className="w-4.5 h-4.5 text-white/40" />
                    <h5 className="font-sans text-[#E0E0E0] text-xs">Minimum Acceptable Draft</h5>
                  </div>
                  <p className="text-white/40 leading-relaxed text-[11px] font-sans">
                    {task.panicPlan?.minimumAcceptable}
                  </p>
                </div>
              </div>

              {/* Adrenaline Call to Action */}
              <div className="p-4 bg-[#050505] border border-white/10 rounded-none text-center">
                <span className="text-[#FF4D00] font-bold italic text-xs font-serif">
                  "{task.panicPlan?.finalPush}"
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
