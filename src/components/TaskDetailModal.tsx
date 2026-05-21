"use client";

import { useState, useEffect, useRef } from "react";
import { TaskCard } from "@/app/page";
import { Toast } from "@/components/ToastAndModal";

interface TaskDetailModalProps {
  task: TaskCard;
  onClose: () => void;
}

interface ChatMessage {
  sender: "System" | "User" | "Warning";
  time: string;
  text: string;
  hasLoginAction?: boolean;
}

function getInitialMessages(task: TaskCard): ChatMessage[] {
  const initialMessages: ChatMessage[] = [
    {
      sender: "System",
      time: "10:42:01 AM",
      text: `Task initialized: "${task.title}" (#${task.id}). Establishing browser context...`,
    },
    {
      sender: "System",
      time: "10:42:05 AM",
      text: `Headless chromium viewport opened. Navigation targeted to target URL.`,
    },
  ];

  if (task.status === "review" || task.id === "TSK-095") {
    initialMessages.push({
      sender: "Warning",
      time: "10:42:12 AM",
      text: `Encountered Secure Captcha / Login Wall. Browser session credentials invalid or expired. I need you to manually authenticate to continue.`,
      hasLoginAction: true,
    });
  } else if (task.status === "done") {
    initialMessages.push({
      sender: "System",
      time: "10:42:15 AM",
      text: `Successfully navigated pages, completed commands, extracted text, and finalized task state.`,
    });
  } else if (task.status === "in_progress") {
    initialMessages.push({
      sender: "System",
      time: "10:42:10 AM",
      text: `Actively executing browser steps. Crawling DOM nodes, injecting cookie hashes, and validating actions.`,
    });
  }

  return initialMessages;
}

export default function TaskDetailModal({ task, onClose }: TaskDetailModalProps) {
  const [isPaused, setIsPaused] = useState(task.status === "backlog");
  const [chatInput, setChatInput] = useState("");
  const [authCompleted, setAuthCompleted] = useState(false);
  const [simulatedLoginOpen, setSimulatedLoginOpen] = useState(false);
  
  // Custom mock login credentials
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize dynamic chat history depending on the task
  const [messages, setMessages] = useState<ChatMessage[]>(() => getInitialMessages(task));
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" | "warning" } | null>(null);

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const userMsg: ChatMessage = {
      sender: "User",
      time: userTime,
      text: chatInput,
    };

    setMessages((prev) => [...prev, userMsg]);
    const promptCommand = chatInput;
    setChatInput("");

    // Simulate Agent Response
    setTimeout(() => {
      const agentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      let agentMsgText = `Acknowledged instruction: "${promptCommand}". Running headless simulation...`;

      if (promptCommand.toLowerCase().includes("login") || promptCommand.toLowerCase().includes("auth")) {
        agentMsgText = `Checking authorization token. Please click "Open Browser to Login" on the warning banner or fill in the secure screen details in the Live View panel on the right.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "System",
          time: agentTime,
          text: agentMsgText,
        },
      ]);
    }, 900);
  };

  const handleSimulatedLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setToast({ message: "Please fill out both credentials to authenticate.", type: "warning" });
      return;
    }

    // Success response
    setAuthCompleted(true);
    setSimulatedLoginOpen(false);

    const logTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setMessages((prev) => [
      ...prev,
      {
        sender: "System",
        time: logTime,
        text: `🔐 Secure credential inject successful. Session token generated. Resuming crawler task...`,
      },
    ]);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-secondary/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 cursor-pointer animate-fade-in"
    >
      {/* Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface-container-lowest w-full max-w-[1024px] h-[90vh] max-h-[900px] rounded-xl flex flex-col shadow-lg border border-outline-variant overflow-hidden cursor-default animate-scale-in"
      >
        {/* Modal Header */}
        <header className="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-bright flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-body-sm text-xs text-secondary">Routines &gt; Automation</span>
                <span className="font-label-mono text-xs text-outline font-medium">#{task.id}</span>
              </div>
              <h2 className="font-headline font-semibold text-2xl text-on-surface">
                {task.title}
              </h2>
            </div>
            <div
              className={`border px-3 py-1 rounded-full flex items-center gap-1.5 ml-4 ${
                task.status === "done"
                  ? "bg-tertiary-container border-tertiary-fixed-dim text-on-tertiary-container"
                  : task.status === "review"
                  ? "bg-[#fffbeb] border-[#fcd34d] text-[#b45309]"
                  : isPaused
                  ? "bg-surface-container-high border-outline text-secondary"
                  : "bg-[#e0f2fe] border-[#bae6fd] text-primary"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {task.status === "done"
                  ? "check_circle"
                  : task.status === "review"
                  ? "warning"
                  : isPaused
                  ? "pause"
                  : "sync"}
              </span>
              <span className="font-label-mono text-xs font-bold uppercase tracking-wide">
                {task.status === "done"
                  ? "Completed"
                  : task.status === "review"
                  ? "Action Required"
                  : isPaused
                  ? "Paused"
                  : "Running"}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-on-surface-variant hover:bg-surface-container p-2 rounded transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        {/* Modal Content (2 Columns) */}
        <div className="flex-1 overflow-y-auto md:overflow-hidden flex flex-col md:flex-row min-h-0">
          {/* Left Panel: Chat with Hatus Engine (60%) */}
          <div className="w-full md:w-[60%] flex flex-col border-r border-outline-variant bg-surface-bright h-full overflow-hidden">
            <div className="px-6 py-4 border-b border-outline-variant bg-surface-container-lowest flex-shrink-0">
              <h3 className="font-headline text-lg font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">chat</span>
                Instructions &amp; Logs
              </h3>
            </div>
            
            {/* Scrollable messages area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((msg, index) => (
                <div key={index} className="flex gap-4 animate-slide-up">
                  <div
                    className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 border ${
                      msg.sender === "System"
                        ? "bg-primary-container border-primary/20 text-on-primary-container"
                        : msg.sender === "Warning"
                        ? "bg-[#fffbeb] border-[#fde68a] text-[#b45309]"
                        : "bg-secondary-container border-outline-variant text-on-secondary-container"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {msg.sender === "System"
                        ? "smart_toy"
                        : msg.sender === "Warning"
                        ? "warning"
                        : "person"}
                    </span>
                  </div>
                  
                  <div
                    className={`flex-1 border rounded-lg p-4 shadow-sm relative overflow-hidden ${
                      msg.sender === "Warning"
                        ? "bg-[#fffbeb] border-[#fcd34d]"
                        : "bg-surface-container-low border-outline-variant"
                    }`}
                  >
                    {msg.sender === "Warning" && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#f59e0b]"></div>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <span
                        className={`font-button text-sm font-semibold ${
                          msg.sender === "Warning" ? "text-[#b45309]" : "text-on-surface"
                        }`}
                      >
                        {msg.sender === "System"
                          ? "Hatus Browser"
                          : msg.sender === "Warning"
                          ? "Security Block"
                          : "You"}
                      </span>
                      <span className="font-label-mono text-xs text-secondary">{msg.time}</span>
                    </div>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                      {msg.text}
                    </p>
                    
                    {msg.hasLoginAction && !authCompleted && (
                      <button
                        onClick={() => setSimulatedLoginOpen(true)}
                        className="mt-4 bg-[#f59e0b] hover:bg-[#d97706] text-white font-button text-xs py-2 px-4 rounded transition-colors flex items-center gap-2 shadow-sm w-max font-semibold cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                        Open Browser to Login
                      </button>
                    )}
                  </div>
                </div>
              ))}
              
              {/* Typing indicator */}
              {!isPaused && task.status !== "done" && (
                <div className="flex gap-4 opacity-75">
                  <div className="w-8 h-8 rounded bg-surface-container border border-outline-variant flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[18px] text-secondary animate-pulse">more_horiz</span>
                  </div>
                  <div className="flex-1 flex items-center">
                    <p className="font-body text-xs text-secondary italic">Hatus Engine active... waiting for triggers</p>
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input Area - FULLY FLEXIBLE TYPING */}
            <form onSubmit={handleSendMessage} className="p-6 bg-surface-container-lowest border-t border-outline-variant flex-shrink-0">
              <div className="flex gap-2">
                <input
                  className="flex-1 bg-surface border border-outline-variant rounded-lg px-4 py-2.5 font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="Ask Hatus Browser to run specific instructions, type credentials, etc..."
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary hover:bg-primary/95 px-5 py-2.5 rounded-lg border border-outline-variant flex items-center justify-center cursor-pointer transition-colors shadow-sm active:scale-95"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Panel: Controls & Visual Screen Frame (40%) */}
          <div className="w-full md:w-[40%] bg-surface-container-lowest h-full overflow-y-auto flex flex-col">
            <div className="px-6 py-4 border-b border-outline-variant bg-surface-container-lowest flex-shrink-0">
              <h3 className="font-headline text-lg font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">tune</span>
                Live View &amp; Controls
              </h3>
            </div>
            
            <div className="p-6 space-y-8 flex-1 overflow-y-auto">
              {/* Action Triggers */}
              <section>
                <h4 className="font-label-mono text-[10px] text-secondary mb-3 uppercase tracking-wider font-bold">
                  Actions
                </h4>
                <div className="flex flex-col gap-3">
                  {/* Play/Pause control */}
                  {task.status !== "done" && (
                    <button
                      onClick={() => setIsPaused(!isPaused)}
                      className="w-full bg-surface-container-highest hover:bg-surface-variant text-on-surface font-button text-xs py-2.5 px-4 rounded border border-outline-variant transition-colors flex items-center justify-center gap-2 shadow-sm font-semibold cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {isPaused ? "play_arrow" : "pause"}
                      </span>
                      {isPaused ? "Resume Session" : "Pause Session"}
                    </button>
                  )}
                  
                  {/* Discard & Delete actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={onClose}
                      className="flex-1 bg-surface-container-lowest hover:bg-surface-container text-on-surface font-button text-xs py-2 px-4 rounded border border-outline-variant transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                      Close Panel
                    </button>
                    <button
                      onClick={() => {
                        setToast({ message: "Task session terminated successfully.", type: "info" });
                        setTimeout(() => {
                          onClose();
                        }, 1000);
                      }}
                      className="flex-1 bg-[#fef2f2] hover:bg-[#fee2e2] text-error font-button text-xs py-2 px-4 rounded border border-[#fecaca] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                      Terminate
                    </button>
                  </div>
                </div>
              </section>

              {/* Secure Login Dialog Frame Overlay */}
              {simulatedLoginOpen && !authCompleted && (
                <section className="bg-surface border-2 border-[#f59e0b] rounded-xl p-5 shadow-md animate-scale-in">
                  <h4 className="font-headline text-[#92400e] text-lg font-bold flex items-center gap-1.5 mb-2">
                    <span className="material-symbols-outlined text-[20px]">lock_open</span>
                    Inject Live Credentials
                  </h4>
                  <p className="font-body text-xs text-[#92400e] mb-4">
                    Type your credentials securely. They will be submitted directly to the chromium backend session.
                  </p>
                  
                  <form onSubmit={handleSimulatedLoginSubmit} className="space-y-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-secondary mb-1">Username / Email</label>
                      <input
                        className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2 text-xs text-on-surface focus:outline-none focus:border-[#f59e0b]"
                        type="text"
                        placeholder="e.g. hatus_user@domain.com"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-secondary mb-1">Password</label>
                      <input
                        className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2 text-xs text-on-surface focus:outline-none focus:border-[#f59e0b]"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-white font-button text-xs py-2 rounded font-semibold transition-all mt-2 cursor-pointer"
                    >
                      Authenticate Session
                    </button>
                  </form>
                </section>
              )}

              {/* Live View Headless Frame */}
              <section>
                <h4 className="font-label-mono text-[10px] text-secondary mb-3 uppercase tracking-wider font-bold">
                  Virtual Viewport
                </h4>
                <div className="bg-surface border border-outline-variant rounded-lg overflow-hidden shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="Agent View Screenshot"
                    className="w-full h-auto object-cover border-b border-outline-variant"
                    src={
                      task.id === "TSK-095" || (task.status === "review" && !authCompleted)
                        ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDg0oXwd9-UMICV85jrv0PA3w1HGTYgxnZTgjpXG6eS4hTFz2oBfl6vzhhIcwZwjYWxOMHrzV2DuncZVSZO6V43m7qF538snxGnjSYgsBgVcDlWV_9DtopthUPk4bi5YsDdIPzie0YtEFIhB6zFFq8jnhvenFlTR0gXQSx6VR7mljs4YO7_CTyr2BUPxmssIUIoMKMbDfb1kuzPCoUzCeQfuntDXLSBIhQ89dAw5szFM9C7f2mLFUCPeebymxKFNbT-yHWlD7Ip7Fk"
                        : "https://lh3.googleusercontent.com/aida-public/AB6AXuDg0oXwd9-UMICV85jrv0PA3w1HGTYgxnZTgjpXG6eS4hTFz2oBfl6vzhhIcwZwjYWxOMHrzV2DuncZVSZO6V43m7qF538snxGnjSYgsBgVcDlWV_9DtopthUPk4bi5YsDdIPzie0YtEFIhB6zFFq8jnhvenFlTR0gXQSx6VR7mljs4YO7_CTyr2BUPxmssIUIoMKMbDfb1kuzPCoUzCeQfuntDXLSBIhQ89dAw5szFM9C7f2mLFUCPeebymxKFNbT-yHWlD7Ip7Fk"
                    }
                  />
                  <div className="p-3 bg-surface-container-low flex justify-between items-center text-xs">
                    <span className="font-body text-secondary flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[14px]">visibility</span>
                      {authCompleted ? "Active Browser View" : "Headless Viewport"}
                    </span>
                    <span className="font-label-mono text-outline font-medium">Session: {task.id}</span>
                  </div>
                </div>
              </section>

              {/* Meta Info */}
              <section>
                <h4 className="font-label-mono text-[10px] text-secondary mb-3 uppercase tracking-wider font-bold">
                  Metadata
                </h4>
                <div className="bg-surface border border-outline-variant rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-body text-xs text-secondary">Initiated By</span>
                    <span className="font-body text-xs text-on-surface font-semibold">User Command</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-body text-xs text-secondary">Created At</span>
                    <span className="font-label-mono text-xs text-on-surface font-medium">{task.createdAt}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-outline-variant">
                    <span className="font-body text-xs text-secondary">LLM Driver Model</span>
                    <span className="font-body text-xs bg-surface-container px-2 py-0.5 rounded border border-outline-variant">
                      Gemini 1.5 Pro
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
