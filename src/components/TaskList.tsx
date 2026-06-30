import React, { useState } from "react";
import { Task } from "../types";
import { AlertCircle, Zap, Eye, Trash2, CheckCircle, Check, Search, Filter } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  onTriggerPanic: (task: Task) => void;
  onUpdateProgress: (taskId: string, progress: number) => void;
  onDeleteTask: (taskId: string) => void;
}

export default function TaskList({ tasks, onSelectTask, onTriggerPanic, onUpdateProgress, onDeleteTask }: TaskListProps) {
  const [filter, setFilter] = useState<string>("Active");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Categories list
  const categories = ["Active", "At Risk", "Completed", "All", "Study", "Work", "Personal"];

  const getFilteredTasks = () => {
    let result = [...tasks];

    // Filter logic
    if (filter === "Active") {
      result = result.filter(t => t.progress < 100);
    } else if (filter === "Completed") {
      result = result.filter(t => t.progress === 100);
    } else if (filter === "At Risk") {
      result = result.filter(t => t.progress < 100 && (t.riskLevel === "High" || t.riskLevel === "Critical"));
    } else if (filter !== "All") {
      result = result.filter(t => t.category === filter);
    }

    // Search logic
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }

    // Sort by Priority Score descending, then by deadline ascending
    return result.sort((a, b) => {
      const scoreA = a.priorityScore || 50;
      const scoreB = b.priorityScore || 50;
      if (scoreA !== scoreB) {
        return scoreB - scoreA;
      }
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  };

  const filtered = getFilteredTasks();

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6" id="task-list-root">
      {/* List Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-serif font-light text-white text-2xl">Tactical Task Matrix</h3>
          <p className="text-xs text-white/40 font-mono">Sorted by AI Priority Score & Risk level</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-white/40" />
          <input
            id="task-search-input"
            type="text"
            placeholder="Search rescue targets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#FF4D00]/50"
          />
        </div>
      </div>

      {/* Filters bar */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-4 mb-6">
        <Filter className="w-3.5 h-3.5 text-white/40 mr-2" />
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-btn-${cat.toLowerCase().replace(" ", "-")}`}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
              filter === cat
                ? "bg-[#FF4D00]/15 border border-[#FF4D00]/30 text-[#FF4D00] font-bold"
                : "bg-[#050505] border border-white/10 text-white/40 hover:text-white/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid or Table of Tasks */}
      {filtered.length > 0 ? (
        <div className="space-y-4" id="task-cards-list">
          {filtered.map((task) => {
            const isCompleted = task.progress === 100;
            const isCritical = task.riskLevel === "Critical";
            const isHigh = task.riskLevel === "High";

            return (
              <div
                key={task.id}
                id={`task-card-${task.id}`}
                className={`bg-white/5 border p-5 rounded-2xl transition-all ${
                  isCompleted
                    ? "border-white/10 opacity-60"
                    : isCritical
                    ? "border-[#FF4D00]/30 hover:border-[#FF4D00]/60 shadow-[0_0_15px_rgba(255,77,0,0.1)]"
                    : isHigh
                    ? "border-yellow-500/20 hover:border-yellow-500/40"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  {/* Left Column: Title and Details */}
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                        task.category === "Study" ? "bg-blue-500/15 text-blue-400 border border-blue-500/20" :
                        task.category === "Work" ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20" :
                        task.category === "Personal" ? "bg-teal-500/15 text-teal-400 border border-teal-500/20" :
                        "bg-white/10 text-white/40 border border-white/20"
                      }`}>
                        {task.category.toUpperCase()}
                      </span>

                      {!isCompleted && (
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                          task.riskLevel === "Critical" ? "bg-[#FF4D00]/15 text-[#FF4D00] border border-[#FF4D00]/30" :
                          task.riskLevel === "High" ? "bg-yellow-500/15 text-yellow-500 border border-yellow-500/30" :
                          task.riskLevel === "Medium" ? "bg-amber-500/15 text-amber-500 border border-amber-500/30" :
                          "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                        }`}>
                          {task.riskLevel || "Low"} Risk
                        </span>
                      )}

                      {isCompleted && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" /> Completed
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className={`text-base font-medium text-white ${isCompleted ? "line-through text-white/40" : ""}`}>
                        {task.title}
                      </h4>
                      <p className="text-xs text-white/40 mt-1">{task.description}</p>
                    </div>

                    {/* Deadline and Estimated Hours */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/40 font-mono pt-1">
                      <span>Due: {new Date(task.deadline).toLocaleString()}</span>
                      <span>•</span>
                      <span>Estimate: {task.estimatedHours} hrs</span>
                      <span>•</span>
                      <span>Difficulty: {task.difficulty}</span>
                    </div>

                    {/* Smart next action indicator */}
                    {!isCompleted && task.smartNextAction && (
                      <div className="mt-3 py-2 px-3 bg-[#050505]/40 border border-white/10 rounded-xl text-xs flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="text-white/70 truncate font-mono">
                          <strong className="text-emerald-500">Next step:</strong> {task.smartNextAction}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right Column: AI Priority Score & Action Launchers */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-4 shrink-0 md:border-l md:border-white/10 md:pl-6 min-w-[150px]">
                    {/* Priority Meter */}
                    <div className="text-center md:text-right">
                      <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">AI Priority Score</div>
                      <div className="flex items-baseline justify-center md:justify-end gap-1 mt-1">
                        <span className={`text-3xl font-serif font-light ${
                          isCompleted ? "text-white/40" :
                          (task.priorityScore || 50) >= 80 ? "text-[#FF4D00]" :
                          (task.priorityScore || 50) >= 50 ? "text-yellow-500" :
                          "text-emerald-500"
                        }`}>
                          {task.priorityScore || 50}
                        </span>
                        <span className="text-xs text-white/40 font-mono">/100</span>
                      </div>
                    </div>

                    {/* Quick Progress Adjuster */}
                    <div className="w-32 md:w-full space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono text-white/40">
                        <span>Progress</span>
                        <span>{task.progress}%</span>
                      </div>
                      <input
                        id={`task-${task.id}-progress-slider`}
                        type="range"
                        min="0"
                        max="100"
                        value={task.progress}
                        disabled={isCompleted}
                        onChange={(e) => onUpdateProgress(task.id, parseInt(e.target.value))}
                        className="w-full accent-[#FF4D00] h-1 bg-[#050505] rounded-lg cursor-pointer"
                      />
                    </div>

                    {/* Operational Buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        id={`task-btn-plan-${task.id}`}
                        onClick={() => onSelectTask(task)}
                        title="Open AI Rescue Planner"
                        className="p-2 bg-[#050505] border border-white/10 hover:border-white/20 text-white/40 hover:text-white/80 rounded-xl transition-all cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {!isCompleted && (
                        <button
                          id={`task-btn-panic-${task.id}`}
                          onClick={() => onTriggerPanic(task)}
                          title="Trigger Emergency Panic Mode"
                          className="px-3 py-2 bg-[#FF4D00]/10 hover:bg-[#FF4D00] border border-[#FF4D00]/30 text-[#FF4D00] hover:text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1 shadow-[0_0_10px_rgba(255,77,0,0.2)] cursor-pointer"
                        >
                          <Zap className="w-3.5 h-3.5 animate-bounce" /> Panic
                        </button>
                      )}

                      {isCompleted && (
                        <div className="p-2 text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                      )}

                      <button
                        id={`task-btn-delete-${task.id}`}
                        onClick={() => onDeleteTask(task.id)}
                        title="Delete Task"
                        className="p-2 bg-[#050505] border border-white/10 hover:border-red-500/30 text-white/40 hover:text-red-500 rounded-xl transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center text-white/40 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3">
          <AlertCircle className="w-10 h-10 text-white/20" />
          <p className="text-sm font-medium text-white/70">No tasks found matching current filter context.</p>
          <p className="text-xs text-white/40 max-w-sm font-mono">Create a new task, or loosen your filter parameters.</p>
        </div>
      )}
    </div>
  );
}
