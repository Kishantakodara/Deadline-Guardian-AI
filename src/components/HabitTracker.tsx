import React, { useState } from "react";
import { Goal } from "../types";
import { Plus, Check, Award, Flame, AlertCircle, Sparkles } from "lucide-react";

interface HabitTrackerProps {
  goals: Goal[];
  onToggleGoal: (goalId: string) => void;
  onAddGoal: (title: string) => void;
}

export default function HabitTracker({ goals, onToggleGoal, onAddGoal }: HabitTrackerProps) {
  const [newTitle, setNewTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddGoal(newTitle.trim());
    setNewTitle("");
  };

  const completedCount = goals.filter(g => g.completed).length;
  const totalCount = goals.length;
  const streakLeader = [...goals].sort((a, b) => b.streak - a.streak)[0];

  return (
    <div className="bg-[#080808] border border-white/10 rounded-none p-6" id="habit-tracker-root">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div>
          <h3 className="font-serif font-light text-[#E0E0E0] text-lg">Anchor Habits & Routines</h3>
          <p className="text-xs text-white/40 font-mono">Build focus discipline to avoid deadline rushes</p>
        </div>
        
        {streakLeader && streakLeader.streak > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#FF4D00]/10 border border-[#FF4D00]/20 rounded-none text-[#FF4D00] text-[10px] font-mono">
            <Flame className="w-3.5 h-3.5 text-[#FF4D00] animate-pulse" />
            <span>Top Streak: {streakLeader.streak} days ({streakLeader.title})</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Habits List & Add form */}
        <div className="lg:col-span-7 space-y-4">
          <form onSubmit={handleSubmit} className="flex gap-2" id="add-habit-form">
            <input
              id="habit-title-input"
              type="text"
              placeholder="e.g., 30-minute core focus block without phone..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1 px-4 py-2 bg-[#050505] border border-white/10 rounded-none text-xs font-sans text-[#E0E0E0] placeholder-white/40 focus:outline-none focus:border-[#FF4D00]/50"
            />
            <button
              id="add-habit-btn"
              type="submit"
              className="px-3.5 py-2 bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white rounded-none transition-all cursor-pointer flex items-center justify-center shadow-[0_0_15px_rgba(255,77,0,0.3)]"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          {goals.length > 0 ? (
            <div className="space-y-2.5" id="habits-list-container">
              {goals.map((goal) => (
                <div
                  key={goal.id}
                  id={`habit-card-${goal.id}`}
                  onClick={() => onToggleGoal(goal.id)}
                  className={`flex items-center justify-between p-4 bg-[#050505] border rounded-none cursor-pointer transition-all ${
                    goal.completed
                      ? "border-emerald-500/30 bg-emerald-900/10 opacity-70"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-none border flex items-center justify-center transition-all ${
                      goal.completed
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                        : "border-white/20 bg-[#080808]"
                    }`}>
                      {goal.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <span className={`text-xs font-sans font-medium ${
                      goal.completed ? "line-through text-white/40" : "text-white/70"
                    }`}>
                      {goal.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    <div className="flex items-center gap-1 text-[#FF4D00]">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{goal.streak}d streak</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-white/40 font-sans border border-dashed border-white/10 rounded-none flex flex-col items-center justify-center gap-2">
              <AlertCircle className="w-8 h-8 text-white/20" />
              <p className="text-xs font-medium">No routine anchor habits tracked yet.</p>
              <p className="text-[10px] text-white/40 font-mono">Create small daily routine milestones (e.g., "Outline writing target").</p>
            </div>
          )}
        </div>

        {/* Right Column: AI routine coach recommendations */}
        <div className="lg:col-span-5 bg-[#050505] border border-white/10 rounded-none p-5 flex flex-col justify-between" id="habits-motivation-panel">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#FF4D00]">
              <Sparkles className="w-4.5 h-4.5" />
              <h4 className="font-sans font-light text-xs text-[#E0E0E0]">Tactical Anchor Recommendation</h4>
            </div>

            <p className="text-[11px] text-white/40 leading-relaxed font-sans">
              In cognitive psychology, <strong>"Routine Anchoring"</strong> maintains focus and stabilizes stress when massive pressure strikes. Complete at least one anchor daily habit (e.g. 15-minute skeleton outlines) to ensure continuous operational inertia.
            </p>

            <div className="bg-[#080808] p-4 border border-white/10 rounded-none space-y-2">
              <span className="text-[9px] text-white/40 tracking-widest uppercase font-mono block">ANCHOR PROGRESSION</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-light text-[#E0E0E0] font-sans">
                  {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
                </span>
                <span className="text-[10px] text-white/40 font-mono">completed today ({completedCount}/{totalCount})</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[#FF4D00] font-mono text-[10px]">
            <Award className="w-4 h-4 shrink-0" />
            <span>Maintaining anchors cuts deadline rush risk by 68%.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
