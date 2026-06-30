import React, { useState } from "react";
import { Task } from "../types";
import { X, Calendar, Clock, AlertTriangle, ShieldCheck, Tag, Loader2 } from "lucide-react";

interface AddTaskModalProps {
  onClose: () => void;
  onAdd: (taskData: Omit<Task, "id" | "createdAt">) => Promise<void>;
}

export default function AddTaskModal({ onClose, onAdd }: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [estimatedHours, setEstimatedHours] = useState(2);
  const [importance, setImportance] = useState<"Low" | "Medium" | "High">("High");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard" | "Expert">("Medium");
  const [category, setCategory] = useState<Task["category"]>("Study");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return setError("Title is required");
    if (!deadline) return setError("Deadline is required");
    if (estimatedHours <= 0) return setError("Estimated hours must be greater than 0");

    setIsSubmitting(true);
    setError("");

    try {
      await onAdd({
        title,
        description,
        deadline,
        estimatedHours,
        importance,
        difficulty,
        category,
        progress: 0,
        notes: notes.trim() ? notes : undefined
      });
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to generate AI Risk profiles.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#050505]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" id="add-task-modal-overlay">
      <div className="bg-[#050505] border border-white/10 w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl relative" id="add-task-modal-container">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FF4D00]" />
            <div>
              <h3 className="font-serif font-light text-white text-lg">Add Tactical Deadline</h3>
              <p className="text-[10px] text-white/40 font-mono">SEEDS DYNAMIC AI PRIORITY CALCULATORS</p>
            </div>
          </div>
          <button
            id="close-add-task-modal"
            onClick={onClose}
            className="p-1.5 bg-[#050505] border border-white/10 text-white/40 hover:text-white/80 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-mono text-white/70" id="add-task-form">
          {error && (
            <div className="p-3 bg-red-600/10 border border-red-500/30 text-red-500 rounded-xl font-mono flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Title */}
          <div className="space-y-1">
            <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Task Title *</label>
            <input
              id="task-title-input"
              type="text"
              placeholder="e.g., Final System Design Project Draft"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Description</label>
            <textarea
              id="task-desc-input"
              rows={2}
              placeholder="Detail what needs to be delivered for successful completion..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Deadline */}
            <div className="space-y-1">
              <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block flex items-center gap-1.5">
                <Calendar className="w-3 h-3 text-white/40" /> Deadline Date & Time *
              </label>
              <input
                id="task-deadline-input"
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50"
                required
              />
            </div>

            {/* Estimated Hours */}
            <div className="space-y-1">
              <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-white/40" /> Estimated Work Hours *
              </label>
              <input
                id="task-hours-input"
                type="number"
                min="0.5"
                step="0.5"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(parseFloat(e.target.value))}
                className="w-full px-4 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Importance */}
            <div className="space-y-1">
              <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Importance Level</label>
              <select
                id="task-importance-select"
                value={importance}
                onChange={(e) => setImportance(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50 cursor-pointer"
              >
                <option value="Low">Low Importance</option>
                <option value="Medium">Medium Importance</option>
                <option value="High">High Importance</option>
              </select>
            </div>

            {/* Difficulty */}
            <div className="space-y-1">
              <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Complexity / Difficulty</label>
              <select
                id="task-difficulty-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50 cursor-pointer"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Expert">Expert</option>
              </select>
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block flex items-center gap-1.5">
                <Tag className="w-3 h-3 text-white/40" /> Category
              </label>
              <select
                id="task-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50 cursor-pointer"
              >
                <option value="Study">Study</option>
                <option value="Work">Work</option>
                <option value="Meeting">Meeting</option>
                <option value="Bill Payment">Bill Payment</option>
                <option value="Interview">Interview</option>
                <option value="Personal">Personal</option>
                <option value="Habit">Habit</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Optional Notes */}
          <div className="space-y-1">
            <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Special Constraints / Notes</label>
            <input
              id="task-notes-input"
              type="text"
              placeholder="e.g., No access to external servers, must use pre-approved dataset."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#050505] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#FF4D00]/50"
            />
          </div>

          {/* Submission and CTA */}
          <div className="flex gap-3 pt-4 border-t border-white/10">
            <button
              id="cancel-add-task-btn"
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-[#050505] hover:bg-white/10 text-white/40 font-bold rounded-xl border border-white/10 transition-all cursor-pointer text-center"
            >
              Cancel
            </button>
            <button
              id="submit-add-task-btn"
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-[#FF4D00] hover:bg-[#FF4D00]/80 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(255,77,0,0.3)] flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating AI Profile...
                </>
              ) : (
                "Save & Analyze"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
