import React, { useState, useEffect } from "react";
import { Task } from "../types";
import { ShieldAlert, Calendar, Loader2, PlayCircle, EyeOff, Zap, Flame, Clock, HeartHandshake } from "lucide-react";

interface AiPlannerViewProps {
  task: Task;
  onGeneratePlan: (taskId: string) => Promise<void>;
  onClose: () => void;
}

export default function AiPlannerView({ task, onGeneratePlan, onClose }: AiPlannerViewProps) {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");

  const loadingQuotes = [
    "Analyzing workload metrics & temporal buffer...",
    "Formulating a high-efficiency Minimum Viable Completion Plan...",
    "Eliminating non-critical sub-tasks and outlining skips...",
    "Structuring a customized time-blocked rescue schedule...",
    "Activating AI Coach motivational protocols..."
  ];

  // Rotate loading messages
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      let step = 0;
      setLoadingMessage(loadingQuotes[0]);
      interval = setInterval(() => {
        step = (step + 1) % loadingQuotes.length;
        setLoadingMessage(loadingQuotes[step]);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await onGeneratePlan(task.id);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const hasPlan = !!task.aiPlan;

  return (
    <div className="bg-[#080808] border border-white/10 rounded-none p-6 relative" id="ai-planner-view-root">
      {/* Top Header Row */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#FF4D00]/10 text-[#FF4D00] rounded-none border border-white/10">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#FF4D00] uppercase font-bold">RESCUE ENGINE PANEL</span>
            <h3 className="font-serif font-light text-[#E0E0E0] text-xl truncate max-w-[280px] md:max-w-[400px]">
              AI Strategic Plan: {task.title}
            </h3>
          </div>
        </div>
        <button
          id="close-planner-btn"
          onClick={onClose}
          className="text-xs font-mono text-white/40 hover:text-white/70 border border-white/10 px-3 py-1.5 rounded-none bg-[#050505] transition-all cursor-pointer"
        >
          Close Panel
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center flex flex-col items-center justify-center gap-4" id="planner-loading">
          <Loader2 className="w-12 h-12 text-[#FF4D00] animate-spin" />
          <p className="text-sm font-sans text-white/70">{loadingMessage}</p>
          <p className="text-[10px] tracking-widest uppercase text-white/40 font-mono">Gemini is compiling your custom action sequence...</p>
        </div>
      ) : !hasPlan ? (
        <div className="py-16 text-center max-w-md mx-auto space-y-6" id="planner-prompt-generate">
          <div className="w-14 h-14 bg-[#FF4D00]/10 border border-[#FF4D00]/20 text-[#FF4D00] rounded-none flex items-center justify-center mx-auto">
            <PlayCircle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h4 className="font-serif font-light text-[#E0E0E0] text-xl">Generate AI Rescue Blueprint</h4>
            <p className="text-xs text-white/40 leading-relaxed font-sans">
              Authorize Gemini to analyze this task's metadata, dissect complexity thresholds, and compose a structured, time-blocked action schedule including skips.
            </p>
          </div>
          <button
            id="trigger-plan-generation-btn"
            onClick={handleGenerate}
            className="w-full py-3 bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white font-sans text-sm tracking-wide rounded-none transition-all shadow-[0_0_20px_rgba(255,77,0,0.4)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4" /> Assemble Rescue Blueprint
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="planner-active-content">
          {/* Left Block: Directives */}
          <div className="lg:col-span-7 space-y-5">
            {/* MVP Completion Concept */}
            <div className="bg-[#050505] border border-white/10 p-5 rounded-none space-y-2">
              <div className="flex items-center gap-2 text-[#FF4D00]">
                <Flame className="w-4 h-4" />
                <h4 className="font-sans text-white/70 text-sm">Minimum Viable Completion (MVC)</h4>
              </div>
              <p className="text-white/40 text-xs font-sans leading-relaxed">
                {task.aiPlan?.mvpPlan}
              </p>
            </div>

            {/* Skips & Postponements */}
            <div className="bg-[#050505] border border-white/10 p-5 rounded-none space-y-2">
              <div className="flex items-center gap-2 text-[#E0E0E0]">
                <EyeOff className="w-4 h-4 text-white/40" />
                <h4 className="font-sans text-white/70 text-sm">Ruthless Cut-Down Strategy (Skips)</h4>
              </div>
              <p className="text-white/40 text-xs font-sans leading-relaxed">
                {task.aiPlan?.canSkip}
              </p>
            </div>

            {/* Distraction Isolation */}
            <div className="bg-[#050505] p-5 rounded-none border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-[#E0E0E0]">
                <Clock className="w-4 h-4 text-white/40" />
                <h4 className="font-sans text-white/70 text-sm">Physical Isolation Protocol</h4>
              </div>
              <p className="text-white/40 text-xs font-sans leading-relaxed">
                {task.aiPlan?.focusStrategy}
              </p>
            </div>

            {/* Coach Motivational Push */}
            <div className="p-5 rounded-none bg-[#050505] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-[#E0E0E0]">
                <HeartHandshake className="w-4 h-4 text-[#FF4D00]" />
                <h4 className="font-sans text-white/70 text-sm">Tactical Commander Directive</h4>
              </div>
              <p className="text-white/40 text-xs italic font-sans leading-relaxed border-l border-[#FF4D00]/50 pl-3">
                "{task.aiPlan?.motivationalPush}"
              </p>
            </div>
          </div>

          {/* Right Block: Sequential Action checklist & Schedule */}
          <div className="lg:col-span-5 space-y-6">
            {/* Steps checklist */}
            <div className="bg-[#050505] p-5 rounded-none border border-white/10 space-y-3">
              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Execution Steps Checklist</h4>
              <div className="space-y-3">
                {task.aiPlan?.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 text-xs leading-relaxed">
                    <span className="w-5 h-5 bg-[#080808] border border-white/10 flex items-center justify-center rounded-none font-mono text-[10px] text-white/70 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-white/70">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Time blocked timeline */}
            <div className="bg-[#050505] p-5 rounded-none border border-white/10 space-y-3">
              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Tactical Time-Blocks</h4>
              <div className="space-y-4 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
                {task.aiPlan?.schedule.map((item, idx) => (
                  <div key={idx} className="flex gap-4 relative pl-1">
                    {/* Circle node on timeline */}
                    <span className="w-2 h-2 rounded-none bg-[#FF4D00] border border-white/10 shrink-0 z-10 mt-1.5 ml-0.5"></span>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-white/70 tracking-wider">{item.time}</span>
                      <p className="text-xs text-white/40">{item.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
