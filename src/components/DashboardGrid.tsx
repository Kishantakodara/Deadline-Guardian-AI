import React from "react";
import { Task } from "../types";
import { Clock, AlertOctagon, CheckCircle2, ShieldAlert, Sparkles, TrendingUp, HelpCircle } from "lucide-react";

interface DashboardGridProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  onTriggerPanic: (task: Task) => void;
}

export default function DashboardGrid({ tasks, onSelectTask, onTriggerPanic }: DashboardGridProps) {
  const totalCount = tasks.length;
  const completedTasks = tasks.filter(t => t.progress === 100);
  const completedCount = completedTasks.length;
  const activeTasks = tasks.filter(t => t.progress < 100);
  const activeCount = activeTasks.length;

  // Counts based on riskLevel
  const criticalCount = activeTasks.filter(t => t.riskLevel === "Critical").length;
  const highCount = activeTasks.filter(t => t.riskLevel === "High").length;
  const mediumCount = activeTasks.filter(t => t.riskLevel === "Medium").length;
  const lowCount = activeTasks.filter(t => t.riskLevel === "Low").length;

  // Find the single absolute highest priority task that is active
  const recommendedFocus = [...activeTasks].sort((a, b) => {
    const scoreA = a.priorityScore || 0;
    const scoreB = b.priorityScore || 0;
    return scoreB - scoreA;
  })[0];

  // Next upcoming active task sorted by date
  const upcomingTask = [...activeTasks]
    .filter(t => t.deadline)
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())[0];

  // Helper to format remaining time human-readably
  const getRemainingTimeStr = (deadlineStr: string) => {
    const diffMs = new Date(deadlineStr).getTime() - new Date().getTime();
    if (diffMs <= 0) return "Expired/Due";
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    if (diffHrs === 0) return `${diffMins} mins left`;
    return `${diffHrs}h ${diffMins}m left`;
  };

  return (
    <div className="space-y-6" id="dashboard-grid-root">
      {/* Risk Metrics Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stats-summary-grid">
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-[#FF4D00]/10 text-[#FF4D00] rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-3xl font-serif font-light text-white">{activeCount}</div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest font-semibold mt-1">Active Tasks</div>
          </div>
        </div>

        <div className="bg-[#FF4D00]/10 border border-[#FF4D00]/30 p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-[#FF4D00]/10 text-[#FF4D00] rounded-xl">
            <AlertOctagon className="w-5 h-5" />
          </div>
          <div>
            <div className="text-3xl font-serif font-light text-[#FF4D00]">{criticalCount}</div>
            <div className="text-[10px] text-[#FF4D00] uppercase tracking-widest font-semibold mt-1">Critical Risk</div>
          </div>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/30 p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-xl">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="text-3xl font-serif font-light text-yellow-500">{highCount}</div>
            <div className="text-[10px] text-yellow-500 uppercase tracking-widest font-semibold mt-1">High Risk</div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-white/10 text-white/70 rounded-xl">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-3xl font-serif font-light text-[#E0E0E0]">{completedCount}</div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest font-semibold mt-1">Completed</div>
          </div>
        </div>
      </div>

      {/* Focus & Upcoming Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recommended Focus Task Card */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden" id="ai-recommended-focus">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF4D00]/5 blur-3xl rounded-full"></div>
          
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#FF4D00]" />
            <h3 className="font-serif font-light text-xl text-[#E0E0E0]">Today's Recommended AI Rescue</h3>
          </div>

          {recommendedFocus ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-lg font-medium text-white tracking-tight">{recommendedFocus.title}</h4>
                  <p className="text-white/40 text-xs line-clamp-2 mt-1">{recommendedFocus.description}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="px-2.5 py-1 text-[10px] font-mono bg-[#FF4D00]/15 border border-[#FF4D00]/30 text-[#FF4D00] rounded-full">
                    Priority Score: {recommendedFocus.priorityScore || 90}
                  </span>
                  <span className="text-[11px] font-mono text-white/40">
                    {getRemainingTimeStr(recommendedFocus.deadline)}
                  </span>
                </div>
              </div>

              {recommendedFocus.riskReason && (
                <div className="bg-[#050505]/40 border border-white/10 p-4 rounded-xl text-xs font-mono text-white/70">
                  <span className="text-[#FF4D00] font-bold block mb-1">🚨 DEADLINE RISK ANALYSIS</span>
                  {recommendedFocus.riskReason}
                </div>
              )}

              {recommendedFocus.smartNextAction && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-xs font-mono text-emerald-400">
                  <span className="text-emerald-500 font-bold block mb-1">✓ SMART NEXT ACTION</span>
                  {recommendedFocus.smartNextAction}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  id="rec-focus-plan-btn"
                  onClick={() => onSelectTask(recommendedFocus)}
                  className="flex-1 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white/80 border border-white/10 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Inspect Rescue Plan
                </button>
                <button
                  id="rec-focus-panic-btn"
                  onClick={() => onTriggerPanic(recommendedFocus)}
                  className="px-4 py-2.5 bg-[#FF4D00] hover:bg-[#FF4D00]/80 text-white rounded-xl text-xs font-bold transition-all shadow-[0_0_15px_rgba(255,77,0,0.3)] cursor-pointer"
                >
                  ⚡ Trigger Panic Mode
                </button>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-white/40 flex flex-col items-center justify-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-white/20" />
              <p className="text-sm font-medium">All clear! No active pending deadlines.</p>
              <p className="text-xs text-white/30 max-w-sm">Create a task to initiate the AI Priority Risk analyzer.</p>
            </div>
          )}
        </div>

        {/* Impending Timeline Ticker */}
        <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between" id="upcoming-timeline">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-yellow-500" />
              <h3 className="font-serif font-light text-xl text-[#E0E0E0]">Urgent Deadline Chronometer</h3>
            </div>

            {upcomingTask ? (
              <div className="space-y-4">
                <div className="bg-[#FF4D00]/10 border border-[#FF4D00]/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-mono tracking-widest text-[#FF4D00] font-bold uppercase">NEXT LOOMING TARGET</span>
                    <span className="text-xs font-mono text-white/70 font-bold bg-[#050505] px-2 py-0.5 rounded">
                      {getRemainingTimeStr(upcomingTask.deadline)}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1">{upcomingTask.title}</h4>
                  <p className="text-white/40 text-xs font-mono mt-1">Due: {new Date(upcomingTask.deadline).toLocaleString()}</p>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex justify-between text-xs font-mono text-white/40 border-b border-white/10 pb-2">
                    <span>Task Name</span>
                    <span>Remaining Time Buffer</span>
                  </div>
                  {activeTasks.slice(0, 3).map(t => (
                    <div 
                      key={t.id} 
                      onClick={() => onSelectTask(t)}
                      className="flex justify-between items-center text-xs font-mono hover:bg-white/5 p-2 rounded-lg cursor-pointer transition-all"
                    >
                      <span className="text-white/70 truncate max-w-[180px] font-medium">{t.title}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        t.riskLevel === "Critical" ? "bg-[#FF4D00]/20 text-[#FF4D00]" :
                        t.riskLevel === "High" ? "bg-yellow-500/20 text-yellow-500" :
                        t.riskLevel === "Medium" ? "bg-amber-500/20 text-amber-500" :
                        "bg-emerald-500/20 text-emerald-500"
                      }`}>
                        {getRemainingTimeStr(t.deadline)}
                      </span>
                    </div>
                  ))}
                  {activeTasks.length > 3 && (
                    <p className="text-[10px] text-center text-white/40 italic mt-2">+ {activeTasks.length - 3} other active rescue tasks</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-white/40 font-mono text-xs">
                No scheduled targets on the chronometer timeline.
              </div>
            )}
          </div>

          <div className="bg-[#050505] p-4 rounded-2xl border border-white/10 text-xs font-mono text-white/40 mt-4 flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-[#FF4D00] shrink-0 mt-0.5" />
            <p>
              Guardian calculations are refreshed automatically upon every task modification. Select any task to trigger a detailed tactical analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
