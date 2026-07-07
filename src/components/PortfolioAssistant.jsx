"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const AssistantContext = createContext(null);

const suggestions = [
  "Tell me about your capstone project",
  "What technologies do you use?",
  "What is your UI/UX experience?",
  "What cloud technologies are you familiar with?",
  "What mobile technologies do you know?",
  "What is your work experience?",
  "Tell me about your education",
];

const localResponses = {
  "Tell me about your capstone project":
    "Track Me Safe is a GPS-based monitoring and safety system designed to improve tracking, security, and real-time monitoring workflows. My role included system design, UI/UX design, frontend development, architecture planning, and API integration. The project was recognized as the Best Capstone Project for BS Information Technology under the College of Computer Studies (CCS) at TIP Manila and was awarded in the 2nd TIP Institution-Wide Capstone Competition, competing against entries from both TIP Manila and TIP Quezon City.",
  "What technologies do you use?":
    "I primarily work with Laravel, PHP, JavaScript, TypeScript, React, Next.js, Tailwind CSS, MySQL, Flutter, Android Studio, Git/GitHub, REST APIs, and UI/UX tools such as Figma and Moqups.",
  "What is your UI/UX experience?":
    "I have experience designing modern responsive interfaces, scalable design systems, and user-centered workflows. During my Cocogen internship, I contributed to frontend UI improvements, responsive layouts, and usability-focused interfaces for both web and mobile experiences.",
  "What cloud technologies are you familiar with?":
    "I have foundational experience with Google Cloud concepts, REST API integrations, Firebase concepts, push notifications, SMS integrations, and scalable cloud-connected application architecture.",
  "What mobile technologies do you know?":
    "I have experience with Android Studio, Flutter, mobile UI/UX design, push notifications, API integrations, and local storage concepts for mobile application development.",
  "What is your work experience?":
    "I worked as a Frontend Developer and UI/UX Design Intern at Cocogen Insurance where I contributed to responsive interfaces, scalable design systems, and frontend improvements. I also worked at JEMP Merchandising handling documentation, inventory management, and logistics coordination.",
  "Tell me about your education":
    "I am a BS Information Technology student from the Technological Institute of the Philippines with strong interests in software architecture, cloud systems, UI/UX, and scalable full-stack development.",
};

const initialMessage = {
  role: "assistant",
  content:
    "Hi, I'm Holy's AI Portfolio Assistant. Ask me about Holy's skills, Track Me Safe, UI/UX work, cloud interests, experience, education, or contact details.",
};

export function usePortfolioAssistant() {
  const value = useContext(AssistantContext);

  if (!value) {
    throw new Error("usePortfolioAssistant must be used inside PortfolioAssistantProvider.");
  }

  return value;
}

export default function PortfolioAssistantProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const value = useMemo(() => ({ openAssistant: () => setIsOpen(true) }), []);

  return (
    <AssistantContext.Provider value={value}>
      {children}
      <AssistantModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </AssistantContext.Provider>
  );
}

function AssistantModal({ isOpen, onClose }) {
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [typingText, setTypingText] = useState("");
  const scrollRef = useRef(null);
  const hasConversation = messages.length > 1 || Boolean(typingText) || isLoading;

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading, typingText]);

  async function sendMessage(value = input) {
    const prompt = value.trim();
    if (!prompt || isLoading) return;

    const nextMessages = [...messages, { role: "user", content: prompt }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);
    setTypingText("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await response.json();
      const answer = response.ok ? data.message : data.error;

      setIsLoading(false);
      revealAssistantMessage(answer || "I'm having trouble responding right now. Please try again.");
    } catch {
      setIsLoading(false);
      revealAssistantMessage("I can't reach the assistant right now. Please try again in a moment.");
    }
  }

  function sendLocalSuggestion(question) {
    if (isLoading || typingText) return;

    const answer = localResponses[question];
    if (!answer) {
      sendMessage(question);
      return;
    }

    setMessages((current) => [...current, { role: "user", content: question }]);
    setInput("");
    setIsLoading(false);
    revealAssistantMessage(answer);
  }

  function revealAssistantMessage(text) {
    let index = 0;
    setTypingText("");

    const timer = window.setInterval(() => {
      index += 2;
      setTypingText(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(timer);
        setTypingText("");
        setMessages((current) => [...current, { role: "assistant", content: text }]);
      }
    }, 16);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 px-4 py-6 backdrop-blur-xl"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-[100dvh] w-full max-w-3xl scale-100 flex-col overflow-hidden border border-white/15 bg-slate-950/85 shadow-[0_28px_120px_rgba(79,70,229,0.35)] ring-1 ring-indigo-400/20 animate-[assistant-in_180ms_ease-out] sm:h-[86vh] sm:rounded-[2rem]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.28),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.16),_transparent_30%)]" />

        <header className="shrink-0 flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="min-w-0 pr-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">Holy's AI Portfolio Assistant</p>
            <h2 className="mt-1 text-lg font-bold text-white sm:text-xl">Ask about skills, projects, and experience</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Close portfolio assistant"
          >
            x
          </button>
        </header>

        <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          {messages.map((message, index) => (
            <ChatBubble key={`${message.role}-${index}`} message={message} />
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-3xl border border-white/10 bg-white/8 px-4 py-3 text-slate-200 shadow-lg">
                <span className="inline-flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-300 [animation-delay:-0.2s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-300 [animation-delay:-0.1s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-300" />
                </span>
              </div>
            </div>
          )}

          {typingText && <ChatBubble message={{ role: "assistant", content: typingText }} />}
        </div>

        <div className="shrink-0 border-t border-white/10 p-3 sm:p-5">
          <div className={`${hasConversation ? "hidden sm:flex" : "flex"} mb-3 max-h-28 gap-2 overflow-x-auto overflow-y-auto pb-1 sm:mb-4 sm:max-h-none sm:flex-wrap sm:overflow-visible`}>
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendLocalSuggestion(suggestion)}
                className="shrink-0 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-4 py-2 text-xs font-medium text-indigo-100 transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-400/20 active:translate-y-0 active:scale-95"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex items-end gap-2 rounded-3xl border border-white/10 bg-white/8 p-2 shadow-[0_18px_60px_rgba(15,23,42,0.25)] sm:gap-3"
          >
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              rows={1}
              placeholder="Ask Holy's assistant..."
              className="max-h-24 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-400 sm:max-h-32 sm:px-4"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[84%] rounded-3xl px-4 py-3 text-sm leading-relaxed shadow-lg ${
          isUser
            ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-indigo-500/20"
            : "border border-white/10 bg-white/8 text-slate-100"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
