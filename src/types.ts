export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO String or datetime string
  estimatedHours: number;
  importance: "Low" | "Medium" | "High";
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  category: "Study" | "Work" | "Meeting" | "Bill Payment" | "Interview" | "Personal" | "Habit" | "Other";
  progress: number; // 0 to 100
  notes?: string;
  
  // AI Generated fields
  priorityScore?: number; // 0 to 100
  riskLevel?: "Low" | "Medium" | "High" | "Critical";
  riskReason?: string;
  smartNextAction?: string;
  aiPlan?: {
    steps: string[];
    schedule: { time: string; action: string }[];
    firstAction: string;
    canSkip: string;
    focusStrategy: string;
    motivationalPush: string;
    riskWarning: string;
    mvpPlan: string;
  };
  panicPlan?: {
    urgencyTitle: string;
    criticality: string;
    countdownMilestones: { label: string; offsetMinutes: number }[];
    emergencyPlan: string[];
    next15Minutes: string;
    fastestPath: string;
    minimumAcceptable: string;
    confidenceScore: number;
    finalPush: string;
  };
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  completed: boolean;
  streak: number;
  lastCompletedDate?: string;
}

export interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}
