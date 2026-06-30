import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with safety checks
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("✅ Gemini API initialized successfully.");
  } catch (error) {
    console.error("❌ Failed to initialize Gemini API:", error);
  }
} else {
  console.log("ℹ️ GEMINI_API_KEY is not set or using placeholder. Running in smart fallback mode.");
}

// Helper to check if AI is active
const isAiActive = () => ai !== null;

// Helper: Calculate fallback Priority and Risk without API
function localFallbackPriority(task: any) {
  const now = new Date();
  const deadline = new Date(task.deadline);
  const diffMs = deadline.getTime() - now.getTime();
  const diffHours = Math.max(0.1, diffMs / (1000 * 60 * 60));

  // Base score calculation
  let score = 0;
  
  // Deadline proximity factor (up to 45 pts)
  if (diffHours <= 2) score += 45;
  else if (diffHours <= 6) score += 40;
  else if (diffHours <= 12) score += 35;
  else if (diffHours <= 24) score += 25;
  else if (diffHours <= 48) score += 15;
  else score += 5;

  // Importance factor (up to 25 pts)
  if (task.importance === "High") score += 25;
  else if (task.importance === "Medium") score += 15;
  else score += 5;

  // Progress factor (up to 20 pts)
  const remainingProgress = 100 - (task.progress || 0);
  score += (remainingProgress / 100) * 20;

  // Difficulty factor (up to 10 pts)
  if (task.difficulty === "Expert") score += 10;
  else if (task.difficulty === "Hard") score += 8;
  else if (task.difficulty === "Medium") score += 5;
  else score += 2;

  const priorityScore = Math.min(100, Math.max(10, Math.round(score)));

  let riskLevel: "Low" | "Medium" | "High" | "Critical" = "Low";
  let riskReason = "";
  let smartNextAction = "";

  if (diffHours <= 4 && task.progress < 50) {
    riskLevel = "Critical";
    riskReason = `Critical time crunch! Only ${task.progress}% complete with less than ${Math.round(diffHours)} hrs remaining on a ${task.difficulty} task.`;
    smartNextAction = "Drop everything else. Initiate Panic Mode for a 15-minute rescue sprint.";
  } else if (diffHours <= 12 && task.progress < 75) {
    riskLevel = "High";
    riskReason = `High risk! Over half of the workload is left, and the deadline is in ${Math.round(diffHours)} hours.`;
    smartNextAction = "Create a Minimum Viable Completion Plan (MVCP) and do a 30-minute deep block.";
  } else if (diffHours <= 36 || task.importance === "High") {
    riskLevel = "Medium";
    riskReason = `Medium risk. Solid buffer remains, but this high impact task requires focus to avoid a rush.`;
    smartNextAction = "Allocate 45 minutes today to outline the core requirements.";
  } else {
    riskLevel = "Low";
    riskReason = "Task is well-paced with healthy lead time.";
    smartNextAction = "Review requirements and check off easy sub-items.";
  }

  return { priorityScore, riskLevel, riskReason, smartNextAction };
}

// 1. API: Analyze Task (Returns Score, Risk level, Reason, Next action)
app.post("/api/gemini/analyze-task", async (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ error: "Task data is required" });
  }

  const fallback = localFallbackPriority(task);

  if (!isAiActive()) {
    return res.json({ ...fallback, note: "Fallback mode (GEMINI_API_KEY not configured)" });
  }

  try {
    const response = await ai!.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Analyze this task for a productivity rescue companion.
Task Title: "${task.title}"
Description: "${task.description}"
Deadline: ${task.deadline} (Current server time: ${new Date().toISOString()})
Estimated Completion Time: ${task.estimatedHours} hours
Importance: ${task.importance}
Difficulty: ${task.difficulty}
Category: ${task.category}
Current Progress: ${task.progress}%
Notes: "${task.notes || ""}"

Calculate:
1. priorityScore: A numeric rating from 10 to 100 on how urgently this task needs attention.
2. riskLevel: "Low", "Medium", "High", or "Critical".
3. riskReason: A concise, human-oriented explanation of the risk (1-2 sentences).
4. smartNextAction: A highly specific, extremely low-friction first physical action the user can complete in under 5 minutes to break procrastination.

Return valid JSON adhering exactly to this schema:
{
  "priorityScore": number,
  "riskLevel": "Low" | "Medium" | "High" | "Critical",
  "riskReason": string,
  "smartNextAction": string
}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            priorityScore: { type: Type.INTEGER, description: "Score from 10 to 100" },
            riskLevel: { type: Type.STRING, description: "Low, Medium, High, or Critical" },
            riskReason: { type: Type.STRING, description: "Short explanation" },
            smartNextAction: { type: Type.STRING, description: "Immediate physical task" }
          },
          required: ["priorityScore", "riskLevel", "riskReason", "smartNextAction"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return res.json(data);
  } catch (err: any) {
    console.error("Gemini analyze-task error:", err.message);
    return res.json({ ...fallback, note: `Fallback applied due to error: ${err.message}` });
  }
});

// 2. API: Generate Plan (Returns Step-by-step action plan, Time-block schedule, etc.)
app.post("/api/gemini/plan", async (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ error: "Task data is required" });
  }

  const fallbackPlan = {
    steps: [
      "Gather reference documents and open workspace environment.",
      "Outline the core structure (write out headers or sub-items).",
      "Focus solely on the primary deliverable first (the MVP draft).",
      "Verify format, clean minor errors, and prepare for immediate submission."
    ],
    schedule: [
      { time: "00:00 - 00:15", action: "Environment Setup & Core Requirements Audit" },
      { time: "00:15 - 01:00", action: "First Focused Focus Sprint: Build foundation / skeleton draft" },
      { time: "01:00 - 01:10", action: "Mental Resets: Stand, hydration, deep breathing" },
      { time: "01:10 - 01:45", action: "Second Focused Focus Sprint: Write/Execute remaining core sections" },
      { time: "01:45 - 02:00", action: "Rapid Submission Check & Push Live" }
    ],
    firstAction: `Create a file or document titled "${task.title} Outline" and write three main headings.`,
    canSkip: "Avoid granular editing, visual themes, or non-essential features until the core is done.",
    focusStrategy: "Put phone in another room, close YouTube/social tabs, open full-screen IDE/Word doc.",
    motivationalPush: "Progress is better than perfection! Even 15 minutes of focus will shatter your inertia.",
    riskWarning: "The clock is ticking. Traditional passive reminders won't rescue you—action is the only cure.",
    mvpPlan: `Submit the primary core requirements of "${task.title}" first. You can always iterate or submit polish in a follow-up.`
  };

  if (!isAiActive()) {
    return res.json({ ...fallbackPlan, note: "Fallback plan (GEMINI_API_KEY not configured)" });
  }

  try {
    const response = await ai!.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an elite productivity rescue coach. Given this task, design an aggressive but realistic rescue plan to prevent a missed deadline.
Task: "${task.title}"
Description: "${task.description}"
Deadline: ${task.deadline} (Current Server Time: ${new Date().toISOString()})
Available Time Estimated: ${task.estimatedHours} hours
Difficulty: ${task.difficulty}
Importance: ${task.importance}
Progress: ${task.progress}%

Generate:
1. steps: An array of 4-5 clear sequential actionable steps.
2. schedule: An array of time-block objects containing { "time": "e.g., 2:00 PM - 2:30 PM", "action": "specific task focus" }. Ensure it is realistic based on current time and duration.
3. firstAction: The single absolute smallest physical action to take right now to start.
4. canSkip: What visual fluff or low-value details the user can skip to hit the deadline.
5. focusStrategy: A physical distraction-blocking tactic.
6. motivationalPush: A concise, impactful motivational message.
7. riskWarning: A direct assessment of the risk of missing this deadline.
8. mvpPlan: What a minimal acceptable completed version of this task looks like.

Return JSON matching this schema:
{
  "steps": [string],
  "schedule": [ { "time": string, "action": string } ],
  "firstAction": string,
  "canSkip": string,
  "focusStrategy": string,
  "motivationalPush": string,
  "riskWarning": string,
  "mvpPlan": string
}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  action: { type: Type.STRING }
                },
                required: ["time", "action"]
              }
            },
            firstAction: { type: Type.STRING },
            canSkip: { type: Type.STRING },
            focusStrategy: { type: Type.STRING },
            motivationalPush: { type: Type.STRING },
            riskWarning: { type: Type.STRING },
            mvpPlan: { type: Type.STRING }
          },
          required: ["steps", "schedule", "firstAction", "canSkip", "focusStrategy", "motivationalPush", "riskWarning", "mvpPlan"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return res.json(data);
  } catch (err: any) {
    console.error("Gemini plan error:", err.message);
    return res.json({ ...fallbackPlan, note: `Fallback applied due to error: ${err.message}` });
  }
});

// 3. API: Panic Mode (Returns emergency rescue items, countdown metrics, etc.)
app.post("/api/gemini/panic", async (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ error: "Task data is required" });
  }

  const fallbackPanic = {
    urgencyTitle: "🚨 HIGH-VELOCITY CRITICAL WORK SPRINT ACTIVE",
    criticality: "EXACT COMPLIANCE MODE REQUIRED",
    countdownMilestones: [
      { label: "Immediate Skeleton Draft (Get words/code on the page)", offsetMinutes: 10 },
      { label: "Assemble Core Components (Functional elements only)", offsetMinutes: 30 },
      { label: "Rapid Export, Error Check, & Hit Submit", offsetMinutes: 50 },
      { label: "Absolute Deadline Submission Limit", offsetMinutes: 60 }
    ],
    emergencyPlan: [
      "Disconnect all social media. Set phone to DO NOT DISTURB.",
      "Build only the critical core component. Ignore polishing, grammar, and styling.",
      "Work in single-tasking flow. Multitasking is your enemy right now."
    ],
    next15Minutes: "Grab a single notepad or document. Write out exactly 3 key items that must exist for this to be accepted, and do the easiest one immediately.",
    fastestPath: "Use a template or pre-built sample, copy layout structures, write straightforward answers without fluff.",
    minimumAcceptable: "A fully working layout or summary containing the core logic, omitting premium styling or optional sections.",
    confidenceScore: 80,
    finalPush: "This is the line in the sand. Do not panic, just focus. Action cures fear. Move now!"
  };

  if (!isAiActive()) {
    return res.json({ ...fallbackPanic, note: "Fallback panic (GEMINI_API_KEY not configured)" });
  }

  try {
    const response = await ai!.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an Emergency Task Rescue Agent. The user is in absolute PANIC MODE for the following task. Create a ruthless, hyper-focused, immediate 60-minute emergency speed-run rescue guide.
Task: "${task.title}"
Description: "${task.description}"
Deadline: ${task.deadline}
Difficulty: ${task.difficulty}
Category: ${task.category}
Current Progress: ${task.progress}%

Generate:
1. urgencyTitle: A high-impact, intense title for the emergency dashboard.
2. criticality: Risk rating (e.g., SEVERE CRITICAL, DEADLINE AT RISK).
3. countdownMilestones: Array of milestones that fit within the remaining minutes, with sequential 'offsetMinutes' up to 60.
4. emergencyPlan: 3 brutal, zero-fluff, actionable emergency directives.
5. next15Minutes: A physical micro-instruction to start in the next 15 seconds.
6. fastestPath: A shortcut or hack to bypass standard slow processes.
7. minimumAcceptable: Define exactly what the 'ugly but complete' draft must contain to receive passing/submission credit.
8. confidenceScore: An integer (0-100) indicating confidence that they can finish if they follow this exact sprint.
9. finalPush: An intense, adrenaline-pumping, highly motivational wake-up text.

Return JSON conforming exactly to:
{
  "urgencyTitle": string,
  "criticality": string,
  "countdownMilestones": [ { "label": string, "offsetMinutes": number } ],
  "emergencyPlan": [string],
  "next15Minutes": string,
  "fastestPath": string,
  "minimumAcceptable": string,
  "confidenceScore": number,
  "finalPush": string
}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            urgencyTitle: { type: Type.STRING },
            criticality: { type: Type.STRING },
            countdownMilestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  offsetMinutes: { type: Type.INTEGER }
                },
                required: ["label", "offsetMinutes"]
              }
            },
            emergencyPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
            next15Minutes: { type: Type.STRING },
            fastestPath: { type: Type.STRING },
            minimumAcceptable: { type: Type.STRING },
            confidenceScore: { type: Type.INTEGER },
            finalPush: { type: Type.STRING }
          },
          required: ["urgencyTitle", "criticality", "countdownMilestones", "emergencyPlan", "next15Minutes", "fastestPath", "minimumAcceptable", "confidenceScore", "finalPush"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return res.json(data);
  } catch (err: any) {
    console.error("Gemini panic error:", err.message);
    return res.json({ ...fallbackPanic, note: `Fallback applied due to error: ${err.message}` });
  }
});

// 4. API: AI Coach Chat
app.post("/api/gemini/coach", async (req, res) => {
  const { messages, tasks } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required" });
  }

  const lastMessage = messages[messages.length - 1]?.text || "Hello";

  // Build high quality coach context
  const taskSummary = (tasks || []).map((t: any) => 
    `- "${t.title}" (Due: ${t.deadline}, Progress: ${t.progress}%, Difficulty: ${t.difficulty}, Risk: ${t.riskLevel || 'Unknown'})`
  ).join("\n");

  const systemInstruction = `You are "Deadline Guardian AI Coach" — a firm, strategic, yet deeply supportive productivity emergency specialist. 
Your job is to prevent procrastination and guide the user through tight deadlines.
Avoid soft, generic advice like "just make a list." Give actionable, hyper-focused instructions.
Use terms like "Focus Sprint," "Minimum Viable Completion," "Panic Mode," and "Deadline Risk."
Keep responses punchy, concise, and structured with bold terms for readability.
Here is the user's current task pool:
${taskSummary || "No tasks active currently."}
Be responsive to the user's stress level and help them decide exactly what single task to start right now.`;

  if (!isAiActive()) {
    // Return a smart fallback response
    let reply = "";
    if (lastMessage.toLowerCase().includes("stressed") || lastMessage.toLowerCase().includes("panic")) {
      reply = "Take a slow, deep breath. **Inhale for 4 seconds, exhale for 4 seconds.** Now, look at your task list. We are going to trigger **Panic Mode** on your most critical task right now. This will build a hyper-focused **60-minute Focus Sprint**. I'm here with you. What task are we tackling?";
    } else if (lastMessage.toLowerCase().includes("what") && lastMessage.toLowerCase().includes("do")) {
      if (tasks && tasks.length > 0) {
        const topTask = tasks[0];
        reply = `Looking at your dashboard, your top priority task is **"${topTask.title}"** (Progress: ${topTask.progress}%). AI recommends a immediate **Focus Sprint**:
1. Open the file or workspace for this task.
2. Commit to working for exactly **15 minutes** with no phone.
3. Don't edit—just write or build ugly-but-functional elements.
Would you like me to formulate a 15-minute skeleton plan for this?`;
      } else {
        reply = "You currently have no tasks in your tracker! Let's get ahead of the game. Click **'Add Rescue Task'** at the top, enter the title, estimated time, and deadline, and I will instantly map out a risk profile and custom action guide for you.";
      }
    } else {
      reply = `I am on alert. Based on your task list, we need to protect your schedule. 
- Try asking me: **"What should I do right now?"** or **"I am stressed, give me a rescue plan."**
- Click **Panic Mode** next to any critical task to launch our emergency system immediately. 
How can I best coordinate your schedule today?`;
    }
    return res.json({ text: reply, note: "Fallback coach (GEMINI_API_KEY not configured)" });
  }

  try {
    // Format conversation history for Gemini chat API structure
    const history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    // Start a chat using the recommended pattern
    const chat = ai!.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.8
      },
      history: history
    });

    const response = await chat.sendMessage({
      message: lastMessage
    });

    return res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini coach error:", err.message);
    return res.json({ 
      text: "I am having trouble reaching the main tactical grid, but I am still on guard. Let's tackle your highest urgency task immediately. No distractions, close all other tabs and let's get 15 minutes of work done!",
      note: `Fallback applied due to error: ${err.message}` 
    });
  }
});

// Vite server setup & static assets routing
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("🛠️ Starting Vite in development middleware mode.");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("🚀 Serving static production assets from dist/.");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`📡 Deadline Guardian AI server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
