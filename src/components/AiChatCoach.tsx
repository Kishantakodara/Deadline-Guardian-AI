import React, { useState, useRef, useEffect } from "react";
import { Message, Task } from "../types";
import { MessageSquare, Send, Sparkles, AlertTriangle, Loader2, Play } from "lucide-react";

interface AiChatCoachProps {
  messages: Message[];
  tasks: Task[];
  onSendMessage: (text: string) => Promise<void>;
  isGenerating: boolean;
}

export default function AiChatCoach({ messages, tasks, onSendMessage, isGenerating }: AiChatCoachProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isGenerating]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isGenerating) return;
    const msg = inputText.trim();
    setInputText("");
    await onSendMessage(msg);
  };

  const handlePresetClick = async (presetText: string) => {
    if (isGenerating) return;
    await onSendMessage(presetText);
  };

  const presets = [
    "What should I do right now?",
    "I have only 2 hours left, help me.",
    "I am stressed, give me a rescue plan.",
    "Which task should I complete first?"
  ];

  return (
    <div className="bg-[#080808] border border-white/10 rounded-none p-6 flex flex-col h-[500px]" id="ai-chat-coach-root">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#FF4D00]/10 text-[#FF4D00] rounded-none border border-white/10">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif font-light text-[#E0E0E0] text-sm">AI Tactical Rescue Coach</h3>
            <p className="text-[10px] text-white/40 font-mono">Real-time coaching & dynamic planning</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-900/10 px-2 py-0.5 rounded-none border border-emerald-500/20">
          <Sparkles className="w-3 h-3" />
          <span>ON GUARD</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4 font-mono text-xs text-white/70" id="chat-messages-container">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="p-4 bg-[#050505] border border-white/10 text-[#FF4D00] rounded-none animate-pulse shadow-[0_0_15px_rgba(255,77,0,0.2)]">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif font-light text-[#E0E0E0] text-sm">Initiate Rescue Briefing</h4>
              <p className="text-[10px] text-white/40 max-w-xs leading-normal font-sans">
                Ask me for tactical rescue instructions, prioritization choices, or high-intensity focus sprints.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  id={`chat-message-${msg.id}`}
                >
                  <div className={`max-w-[85%] rounded-none px-4 py-3 border text-xs leading-relaxed ${
                    isUser
                      ? "bg-[#FF4D00]/10 border-[#FF4D00]/30 text-[#E0E0E0] font-sans"
                      : "bg-[#050505] border-white/10 text-white/70"
                  }`}>
                    {/* Render message formatting (handling bold highlights seamlessly) */}
                    <p className="whitespace-pre-line">
                      {msg.text}
                    </p>
                    <span className="text-[8px] text-white/40 block text-right mt-1.5 font-mono">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}
            
            {/* Thinking Loader */}
            {isGenerating && (
              <div className="flex justify-start" id="chat-thinking-loader">
                <div className="bg-[#050505] border border-white/10 rounded-none px-4 py-3 flex items-center gap-2 text-[10px] text-[#FF4D00]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF4D00]" />
                  <span>Tactical Coordinator is formulating plan...</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Preset Chips Bar */}
      {messages.length === 0 && (
        <div className="py-2 space-y-1 shrink-0" id="chat-presets-bar">
          <span className="text-[9px] text-white/40 font-bold tracking-wider block font-mono">TACTICAL INQUIRY SHORTCUTS:</span>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset, idx) => (
              <button
                key={idx}
                id={`preset-chip-${idx}`}
                onClick={() => handlePresetClick(preset)}
                disabled={isGenerating}
                className="px-2.5 py-1.5 bg-[#050505] hover:bg-white/5 border border-white/10 hover:border-white/30 text-white/40 hover:text-white/70 text-[10px] rounded-none transition-all text-left cursor-pointer flex items-center gap-1 font-sans"
              >
                <Play className="w-2 h-2 text-[#FF4D00] shrink-0" />
                <span>{preset}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSend} className="flex gap-2 mt-3 pt-3 border-t border-white/10 shrink-0" id="chat-input-form">
        <input
          id="chat-text-input"
          type="text"
          placeholder="Compose tactical message for AI Coach..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isGenerating}
          className="flex-1 px-4 py-2.5 bg-[#050505] border border-white/10 rounded-none text-xs font-sans text-[#E0E0E0] placeholder-white/40 focus:outline-none focus:border-[#FF4D00]/50 disabled:opacity-50"
        />
        <button
          id="chat-send-btn"
          type="submit"
          disabled={isGenerating || !inputText.trim()}
          className="px-4 bg-[#FF4D00] hover:bg-[#FF4D00]/90 disabled:bg-[#FF4D00]/30 disabled:opacity-50 text-white rounded-none transition-all cursor-pointer flex items-center justify-center shadow-[0_0_15px_rgba(255,77,0,0.3)] disabled:shadow-none"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
