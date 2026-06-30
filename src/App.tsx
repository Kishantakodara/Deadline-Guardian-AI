import React, { useState, useEffect } from "react";
import { Task, Goal, Message } from "./types";
import LandingPage from "./components/LandingPage";
import DashboardGrid from "./components/DashboardGrid";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";
import AiPlannerView from "./components/AiPlannerView";
import PanicModeOverlay from "./components/PanicModeOverlay";
import HabitTracker from "./components/HabitTracker";
import AiChatCoach from "./components/AiChatCoach";
import GoogleTechAbout from "./components/GoogleTechAbout";
import { Shield, Sparkles, LayoutDashboard, CheckSquare, MessageSquare, Tag, Terminal, LogOut, Plus } from "lucide-react";

// SEED SAMPLE DATA ON FIRST RUN
const SAMPLE_TASKS: Task[] = [
  {
    id: "sample-1",
    title: "Algorithms Final Study Guide",
    description: "Review Module 3 Dynamic Programming and Module 5 Graph Traversal proofs for the final submission.",
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 3.5).toISOString(), // 3.5 hours from now
    estimatedHours: 4,
    importance: "High",
    difficulty: "Hard",
    category: "Study",
    progress: 20,
    priorityScore: 94,
    riskLevel: "Critical",
    riskReason: "High-complexity task due in less than 4 hours with only 20% progress.",
    smartNextAction: "Open module 3 slides and write out the Fibonacci memoization formula on paper.",
    createdAt: new Date().toISOString()
  },
  {
    id: "sample-2",
    title: "Marketing Strategy Deliverable",
    description: "Compile slide deck for client presentation, focusing on competitor positioning.",
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString(), // 18 hours from now
    estimatedHours: 5,
    importance: "Medium",
    difficulty: "Medium",
    category: "Work",
    progress: 55,
    priorityScore: 72,
    riskLevel: "High",
    riskReason: "Significant workload left on slide generation due in under 24 hours.",
    smartNextAction: "Open presentation template and draft 3 competitor titles.",
    createdAt: new Date().toISOString()
  },
  {
    id: "sample-3",
    title: "AWS Cloud Deployment Plan",
    description: "Write structural documentation for the upcoming ECS container pipeline backup architecture.",
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 72).toISOString(), // 3 days from now
    estimatedHours: 2,
    importance: "Low",
    difficulty: "Easy",
    category: "Work",
    progress: 10,
    priorityScore: 38,
    riskLevel: "Low",
    riskReason: "Healthy buffer window remaining on a straightforward script plan.",
    smartNextAction: "Review backup command lines on standard reference pages.",
    createdAt: new Date().toISOString()
  }
];

const SAMPLE_GOALS: Goal[] = [
  { id: "g-1", title: "Complete one 30-minute Focus Block", completed: false, streak: 3 },
  { id: "g-2", title: "Write initial skeleton outline first", completed: true, streak: 5 },
  { id: "g-3", title: "Silence phone and isolate workplace", completed: false, streak: 2 }
];

const INITIAL_WELCOME_MESSAGE: Message = {
  id: "welcome-1",
  sender: "assistant",
  text: `🚨 **Tactical Guardian Core Online.** 

Welcome, Kishan! I am your AI Productivity Rescue Coach. I specialize in preventing missed deadlines and breaking procrastination paralysis.

Here is what we can do:
1. Check the **Urgent Deadline Chronometer** on your Dashboard.
2. Select any task's **AI Planner** to draft step-by-step timetables and list of items to skip.
3. Trigger **Panic Mode** on your most urgent deadlines to deploy our emergency Speed-Run.

Tell me: **"What should I do right now?"** or let me know if you are feeling overwhelmed!`,
  timestamp: new Date().toISOString()
};

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [activeTab, setActiveTab] = useState<"dashboard" | "tasks" | "habits" | "chat" | "about">("dashboard");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  
  const [selectedTaskForPlan, setSelectedTaskForPlan] = useState<Task | null>(null);
  const [selectedTaskForPanic, setSelectedTaskForPanic] = useState<Task | null>(null);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [chatGenerating, setChatGenerating] = useState(false);

  // 1. Initial Load from LocalStorage
  useEffect(() => {
    const storedTasks = localStorage.getItem("deadline_tasks");
    const storedGoals = localStorage.getItem("deadline_goals");
    const storedMessages = localStorage.getItem("deadline_messages");

    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      setTasks(SAMPLE_TASKS);
      localStorage.setItem("deadline_tasks", JSON.stringify(SAMPLE_TASKS));
    }

    if (storedGoals) {
      setGoals(JSON.parse(storedGoals));
    } else {
      setGoals(SAMPLE_GOALS);
      localStorage.setItem("deadline_goals", JSON.stringify(SAMPLE_GOALS));
    }

    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    } else {
      setMessages([INITIAL_WELCOME_MESSAGE]);
      localStorage.setItem("deadline_messages", JSON.stringify([INITIAL_WELCOME_MESSAGE]));
    }
  }, []);

  // Helper to persist state
  const saveTasksToLocalStorage = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem("deadline_tasks", JSON.stringify(newTasks));
  };

  // 2. Add New Task & Query Server for Score/Risk Profile
  const handleAddTask = async (taskData: Omit<Task, "id" | "createdAt">) => {
    const tempId = "task-" + Math.random().toString(36).substring(2, 9);
    const newTask: Task = {
      ...taskData,
      id: tempId,
      createdAt: new Date().toISOString()
    };

    // Query our full-stack Express API route for dynamic AI profile
    try {
      const response = await fetch("/api/gemini/analyze-task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: newTask })
      });
      const data = await response.json();
      
      // Merge AI calculated attributes
      const updatedTask: Task = {
        ...newTask,
        priorityScore: data.priorityScore,
        riskLevel: data.riskLevel,
        riskReason: data.riskReason,
        smartNextAction: data.smartNextAction
      };

      const updatedList = [updatedTask, ...tasks];
      saveTasksToLocalStorage(updatedList);
    } catch (e) {
      console.error("Failed to query analyzer API, writing local estimate", e);
      // Fallback calculations handled server side, if server is completely down calculate basic local parameters
      const updatedList = [newTask, ...tasks];
      saveTasksToLocalStorage(updatedList);
    }
  };

  // 3. Update Progress
  const handleUpdateProgress = (taskId: string, progress: number) => {
    const updated = tasks.map(t => {
      if (t.id === taskId) {
        const isCompleted = progress === 100;
        return {
          ...t,
          progress,
          // If we completed it, lower risk level to low
          riskLevel: isCompleted ? "Low" as const : t.riskLevel,
          priorityScore: isCompleted ? 0 : t.priorityScore
        };
      }
      return t;
    });
    saveTasksToLocalStorage(updated);

    // Sync active planners/panic views if open
    if (selectedTaskForPlan?.id === taskId) {
      setSelectedTaskForPlan(updated.find(t => t.id === taskId) || null);
    }
    if (selectedTaskForPanic?.id === taskId) {
      setSelectedTaskForPanic(updated.find(t => t.id === taskId) || null);
    }
  };

  // 4. Delete Task
  const handleDeleteTask = (taskId: string) => {
    const filtered = tasks.filter(t => t.id !== taskId);
    saveTasksToLocalStorage(filtered);
    if (selectedTaskForPlan?.id === taskId) setSelectedTaskForPlan(null);
    if (selectedTaskForPanic?.id === taskId) setSelectedTaskForPanic(null);
  };

  // 5. Query Server for Strategic Blueprint Plan
  const handleGeneratePlan = async (taskId: string) => {
    const targetTask = tasks.find(t => t.id === taskId);
    if (!targetTask) return;

    try {
      const response = await fetch("/api/gemini/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: targetTask })
      });
      const data = await response.json();

      const updated = tasks.map(t => {
        if (t.id === taskId) {
          return { ...t, aiPlan: data };
        }
        return t;
      });

      saveTasksToLocalStorage(updated);
      setSelectedTaskForPlan(updated.find(t => t.id === taskId) || null);
    } catch (e) {
      console.error("Failed to generate strategic blueprint", e);
    }
  };

  // 6. Query Server for Panic Mode Plan
  const handleGeneratePanicPlan = async (taskId: string) => {
    const targetTask = tasks.find(t => t.id === taskId);
    if (!targetTask) return;

    try {
      const response = await fetch("/api/gemini/panic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: targetTask })
      });
      const data = await response.json();

      const updated = tasks.map(t => {
        if (t.id === taskId) {
          return { ...t, panicPlan: data };
        }
        return t;
      });

      saveTasksToLocalStorage(updated);
      setSelectedTaskForPanic(updated.find(t => t.id === taskId) || null);
    } catch (e) {
      console.error("Failed to generate panic plan", e);
    }
  };

  // 7. Habit System Toggles
  const handleToggleGoal = (goalId: string) => {
    const updated = goals.map(g => {
      if (g.id === goalId) {
        const nextState = !g.completed;
        let streak = g.streak;
        if (nextState) {
          streak += 1;
        } else {
          streak = Math.max(0, streak - 1);
        }
        return {
          ...g,
          completed: nextState,
          streak
        };
      }
      return g;
    });
    setGoals(updated);
    localStorage.setItem("deadline_goals", JSON.stringify(updated));
  };

  const handleAddGoal = (title: string) => {
    const newGoal: Goal = {
      id: "g-" + Math.random().toString(36).substring(2, 9),
      title,
      completed: false,
      streak: 0
    };
    const updated = [...goals, newGoal];
    setGoals(updated);
    localStorage.setItem("deadline_goals", JSON.stringify(updated));
  };

  // 8. Coach Chat Messaging
  const handleSendChatMessage = async (text: string) => {
    const userMsg: Message = {
      id: "msg-" + Math.random().toString(36).substring(2, 9),
      sender: "user",
      text,
      timestamp: new Date().toISOString()
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    localStorage.setItem("deadline_messages", JSON.stringify(updatedHistory));
    setChatGenerating(true);

    try {
      const response = await fetch("/api/gemini/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedHistory, tasks })
      });
      const data = await response.json();

      const assistantMsg: Message = {
        id: "msg-" + Math.random().toString(36).substring(2, 9),
        sender: "assistant",
        text: data.text,
        timestamp: new Date().toISOString()
      };

      const finalHistory = [...updatedHistory, assistantMsg];
      setMessages(finalHistory);
      localStorage.setItem("deadline_messages", JSON.stringify(finalHistory));
    } catch (e) {
      console.error("Failed to fetch chat assistant reply", e);
    } finally {
      setChatGenerating(false);
    }
  };

  // Reset landing
  if (showLanding) {
    return <LandingPage onStart={() => setShowLanding(false)} />;
  }

  return (
    <div className="bg-[#050505] text-[#E0E0E0] min-h-screen flex flex-col selection:bg-[#FF4D00] selection:text-white" id="main-app-root">
      
      {/* Upper Navigation Rail */}
      <nav className="border-b border-white/10 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40 px-6 py-4" id="main-nav">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Brand/Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FF4D00]/10 rounded-xl border border-[#FF4D00]/30 text-[#FF4D00]">
              <Shield className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-serif font-light text-white text-lg leading-none tracking-tight">DEADLINE <span className="text-[#FF4D00]">GUARDIAN</span> AI</h1>
                <span className="px-2 py-0.5 bg-[#FF4D00]/15 border border-[#FF4D00]/30 rounded-md text-[8px] font-mono font-bold text-[#FF4D00]">HACKATHON MVP</span>
              </div>
              <p className="font-mono text-[9px] text-white/40 tracking-wide mt-0.5">Participant: Kishan Takodara | Problem Statement 1</p>
            </div>
          </div>

          {/* Navigation links */}
          <div className="flex items-center gap-1 overflow-x-auto border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
            <button
              id="tab-btn-dashboard"
              onClick={() => { setActiveTab("dashboard"); setSelectedTaskForPlan(null); }}
              className={`px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "dashboard" ? "bg-[#FF4D00]/15 border border-[#FF4D00]/30 text-[#FF4D00] font-bold" : "text-white/40 hover:text-white/80"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              id="tab-btn-tasks"
              onClick={() => { setActiveTab("tasks"); setSelectedTaskForPlan(null); }}
              className={`px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "tasks" ? "bg-rose-500/15 border border-rose-500/20 text-rose-400 font-bold" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <CheckSquare className="w-4 h-4" />
              <span>Rescue Matrix</span>
            </button>

            <button
              id="tab-btn-habits"
              onClick={() => { setActiveTab("habits"); setSelectedTaskForPlan(null); }}
              className={`px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "habits" ? "bg-[#FF4D00]/15 border border-[#FF4D00]/30 text-[#FF4D00] font-bold" : "text-white/40 hover:text-white/80"
              }`}
            >
              <Tag className="w-4 h-4" />
              <span>Habit Anchors</span>
            </button>

            <button
              id="tab-btn-chat"
              onClick={() => { setActiveTab("chat"); setSelectedTaskForPlan(null); }}
              className={`px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "chat" ? "bg-[#FF4D00]/15 border border-[#FF4D00]/30 text-[#FF4D00] font-bold" : "text-white/40 hover:text-white/80"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Rescue Coach</span>
            </button>

            <button
              id="tab-btn-about"
              onClick={() => { setActiveTab("about"); setSelectedTaskForPlan(null); }}
              className={`px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "about" ? "bg-[#FF4D00]/15 border border-[#FF4D00]/30 text-[#FF4D00] font-bold" : "text-white/40 hover:text-white/80"
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>Submission Docs</span>
            </button>

            <div className="border-l border-white/10 pl-2 ml-1">
              <button
                id="landing-exit-btn"
                onClick={() => setShowLanding(true)}
                title="Exit to Landing Page"
                className="p-2 bg-[#050505] border border-white/10 hover:border-white/20 rounded-lg text-white/40 hover:text-white/70 transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </nav>

      {/* Main Core View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6" id="app-main-content">
        
        {/* Urgent Task Plan banner if a plan is loaded in context */}
        {selectedTaskForPlan && (
          <div className="animate-fade-in" id="planner-context-wrapper">
            <AiPlannerView
              task={selectedTaskForPlan}
              onGeneratePlan={handleGeneratePlan}
              onClose={() => setSelectedTaskForPlan(null)}
            />
          </div>
        )}

        {/* Tab Router Panels */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Header with quick CTA */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-serif font-light tracking-tight text-white">Commander Console</h2>
                <p className="text-xs text-white/40 font-mono mt-0.5">Real-time dynamic productivity rescue dashboard</p>
              </div>
              <button
                id="add-task-dash-btn"
                onClick={() => setShowAddTaskModal(true)}
                className="px-4 py-2.5 bg-[#FF4D00] hover:bg-[#FF4D00]/80 text-white rounded-xl text-xs font-bold transition-all shadow-[0_0_15px_rgba(255,77,0,0.3)] flex items-center gap-1.5 cursor-pointer border border-[#FF4D00]/30"
              >
                <Plus className="w-4 h-4" /> Add Rescue Task
              </button>
            </div>

            <DashboardGrid
              tasks={tasks}
              onSelectTask={(task) => { setSelectedTaskForPlan(task); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              onTriggerPanic={(task) => setSelectedTaskForPanic(task)}
            />
          </div>
        )}

        {activeTab === "tasks" && (
          <div className="space-y-6">
            {/* Header with quick CTA */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-serif font-light tracking-tight text-white">Strategic Rescue Matrix</h2>
                <p className="text-xs text-white/40 font-mono mt-0.5">Filter, coordinate, and slice complex requirements</p>
              </div>
              <button
                id="add-task-matrix-btn"
                onClick={() => setShowAddTaskModal(true)}
                className="px-4 py-2.5 bg-[#FF4D00] hover:bg-[#FF4D00]/80 text-white rounded-xl text-xs font-bold transition-all shadow-[0_0_15px_rgba(255,77,0,0.3)] flex items-center gap-1.5 cursor-pointer border border-[#FF4D00]/30"
              >
                <Plus className="w-4 h-4" /> Add Rescue Task
              </button>
            </div>

            <TaskList
              tasks={tasks}
              onSelectTask={(task) => { setSelectedTaskForPlan(task); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              onTriggerPanic={(task) => setSelectedTaskForPanic(task)}
              onUpdateProgress={handleUpdateProgress}
              onDeleteTask={handleDeleteTask}
            />
          </div>
        )}

        {activeTab === "habits" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-serif font-light tracking-tight text-white">Anchor Habits Panel</h2>
              <p className="text-xs text-white/40 font-mono mt-0.5">Build daily routine milestones to secure focus buffers</p>
            </div>
            <HabitTracker
              goals={goals}
              onToggleGoal={handleToggleGoal}
              onAddGoal={handleAddGoal}
            />
          </div>
        )}

        {activeTab === "chat" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-serif font-light tracking-tight text-white">Rescue Commander Briefing</h2>
              <p className="text-xs text-white/40 font-mono mt-0.5">Immediate tactical counseling for extreme time crunch periods</p>
            </div>
            <AiChatCoach
              messages={messages}
              tasks={tasks}
              onSendMessage={handleSendChatMessage}
              isGenerating={chatGenerating}
            />
          </div>
        )}

        {activeTab === "about" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-serif font-light tracking-tight text-white">Technical Integrations & Submission Guides</h2>
              <p className="text-xs text-white/40 font-mono mt-0.5">Architecture metrics and one-click submission forms for Kishan</p>
            </div>
            <GoogleTechAbout />
          </div>
        )}

      </main>

      {/* Floating Add Task Modal overlay */}
      {showAddTaskModal && (
        <AddTaskModal
          onClose={() => setShowAddTaskModal(false)}
          onAdd={handleAddTask}
        />
      )}

      {/* Flagship Panic Mode Overlay */}
      {selectedTaskForPanic && (
        <PanicModeOverlay
          task={selectedTaskForPanic}
          onGeneratePanic={handleGeneratePanicPlan}
          onClose={() => setSelectedTaskForPanic(null)}
        />
      )}

    </div>
  );
}
