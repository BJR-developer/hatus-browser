"use client";

import { useState } from "react";
import TaskDetailModal from "@/components/TaskDetailModal";
import { Toast } from "@/components/ToastAndModal";

export interface TaskCard {
  id: string;
  title: string;
  status: "backlog" | "in_progress" | "review" | "done";
  createdAt: string;
  timeAgo?: string;
  details?: string;
}

export default function Dashboard() {
  const [selectedTask, setSelectedTask] = useState<TaskCard | null>(null);
  const [modeDropdownOpen, setModeDropdownOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState("Auto");
  const [commandText, setCommandText] = useState("");
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" | "warning" } | null>(null);

  const [tasks, setTasks] = useState<TaskCard[]>([
    { id: "TSK-104", title: "LinkedIn Lead Search", status: "backlog", createdAt: "10:30 AM" },
    { id: "TSK-108", title: "Amazon Price Tracker", status: "backlog", createdAt: "10:15 AM" },
    { id: "TSK-112", title: "Facebook Notification Check", status: "in_progress", createdAt: "10:42 AM" },
    { id: "TSK-095", title: "Twitter Login Required", status: "review", createdAt: "09:45 AM" },
    { id: "TSK-091", title: "Morning News Summary", status: "done", createdAt: "08:15 AM", timeAgo: "2h ago" },
    { id: "TSK-088", title: "Email Filter Routine", status: "done", createdAt: "05:42 AM", timeAgo: "5h ago" },
  ]);

  const showToast = (message: string, type: "success" | "info" | "error" | "warning" = "success") => {
    setToast({ message, type });
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newStatus: TaskCard["status"]) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    if (task.status === newStatus) return;

    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
    showToast(`Moved "${task.title}" to ${newStatus.replace("_", " ")}`, "success");
  };

  const handleCreateTask = () => {
    if (!commandText.trim()) {
      showToast("Please enter a command instructions prompt!", "warning");
      return;
    }

    const newId = `TSK-${Math.floor(100 + Math.random() * 900)}`;
    const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // Determine initial column depending on the mode selected
    let initialStatus: TaskCard["status"] = "backlog";
    if (selectedMode === "Run") {
      initialStatus = "in_progress";
    } else if (selectedMode === "Routines") {
      initialStatus = "backlog";
    } else if (selectedMode === "Backlog") {
      initialStatus = "backlog";
    } else {
      // Auto Mode default
      initialStatus = "in_progress";
    }

    const newTask: TaskCard = {
      id: newId,
      title: commandText,
      status: initialStatus,
      createdAt: currentTime,
    };

    setTasks((prev) => [newTask, ...prev]);
    showToast(`Task created under ${selectedMode} Mode!`, "success");
    setCommandText("");
  };

  return (
    <>
      {/* Main Content Area: Kanban Board */}
      <main className="flex-1 overflow-x-auto overflow-y-hidden p-margin-mobile md:p-margin-desktop scrollbar-hide pb-32">
        <div className="flex gap-gutter h-full w-max min-w-full justify-start xl:justify-center">
          {/* Column 1: Backlog */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, "backlog")}
            className="w-kanban-width bg-surface-container-low rounded-xl flex flex-col h-[75vh] border border-outline-variant/30 transition-colors"
          >
            <div className="p-4 border-b border-outline-variant/30 sticky top-0 bg-surface-container-low rounded-t-xl flex justify-between items-center z-10">
              <h2 className="font-headline font-medium text-2xl text-on-surface">Backlog</h2>
              <span className="font-label-mono text-[11px] bg-surface-variant text-on-surface-variant px-2.5 py-0.5 rounded-full font-semibold">
                {tasks.filter((t) => t.status === "backlog").length}
              </span>
            </div>
            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-4">
              {tasks
                .filter((t) => t.status === "backlog")
                .map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => setSelectedTask(task)}
                    className="bg-surface-container-lowest border border-outline-variant p-4 rounded-lg shadow-sm hover:border-primary transition-all duration-200 cursor-grab active:cursor-grabbing group"
                  >
                    <h3 className="font-body text-sm font-medium text-on-surface group-hover:text-primary transition-colors">
                      {task.title}
                    </h3>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-body text-[11px] text-secondary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">calendar_today</span>
                        Created at {task.createdAt}
                      </span>
                      <span className="font-label-mono text-xs text-outline font-semibold">{task.id}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Column 2: In Progress */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, "in_progress")}
            className="w-kanban-width bg-surface-container-low rounded-xl flex flex-col h-[75vh] border border-outline-variant/30 transition-colors"
          >
            <div className="p-4 border-b border-outline-variant/30 sticky top-0 bg-surface-container-low rounded-t-xl flex justify-between items-center z-10">
              <h2 className="font-headline font-medium text-2xl text-on-surface">In Progress</h2>
              <span className="font-label-mono text-[11px] bg-surface-variant text-on-surface-variant px-2.5 py-0.5 rounded-full font-semibold">
                {tasks.filter((t) => t.status === "in_progress").length}
              </span>
            </div>
            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-4">
              {tasks
                .filter((t) => t.status === "in_progress")
                .map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => setSelectedTask(task)}
                    className="bg-surface-container-lowest border-2 border-secondary-fixed p-4 rounded-lg shadow-sm bg-secondary-fixed/10 hover:border-primary transition-all duration-200 cursor-grab active:cursor-grabbing group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-body text-sm font-semibold text-primary group-hover:text-primary-container transition-colors">
                        {task.title}
                      </h3>
                      <span className="material-symbols-outlined animate-spin text-primary text-[18px]">
                        sync
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-6 border-t border-outline-variant/20 pt-2">
                      <span className="font-body text-[11px] text-secondary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">calendar_today</span>
                        Created at {task.createdAt}
                      </span>
                      <span className="font-label-mono text-xs text-outline font-semibold">{task.id}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Column 3: Human Review */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, "review")}
            className="w-kanban-width bg-surface-container-low rounded-xl flex flex-col h-[75vh] border border-outline-variant/30 transition-colors"
          >
            <div className="p-4 border-b border-outline-variant/30 sticky top-0 bg-surface-container-low rounded-t-xl flex justify-between items-center z-10">
              <h2 className="font-headline font-medium text-2xl text-on-surface flex items-center gap-2">
                Human Review
                <span className="material-symbols-outlined text-[#b45309] text-[18px]">error</span>
              </h2>
              <span className="font-label-mono text-[11px] bg-surface-variant text-on-surface-variant px-2.5 py-0.5 rounded-full font-semibold">
                {tasks.filter((t) => t.status === "review").length}
              </span>
            </div>
            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-4">
              {tasks
                .filter((t) => t.status === "review")
                .map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => setSelectedTask(task)}
                    className="bg-surface-container-lowest border border-[#f59e0b] p-4 rounded-lg shadow-sm bg-[#fef3c7]/30 hover:border-[#b45309] transition-all duration-200 cursor-grab active:cursor-grabbing group"
                  >
                    <h3 className="font-body text-sm font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
                      {task.title}
                    </h3>
                    <div className="mt-2 mb-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#fde68a] text-[#b45309] font-body text-xs font-semibold gap-1">
                        <span className="material-symbols-outlined text-[14px]">warning</span> Action Needed
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-4 border-t border-[#f59e0b]/20 pt-2">
                      <span className="font-body text-[11px] text-secondary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">calendar_today</span>
                        Created at {task.createdAt}
                      </span>
                      <span className="font-label-mono text-xs text-outline font-semibold">{task.id}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Column 4: Done */}
          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, "done")}
            className="w-kanban-width bg-surface-container-low rounded-xl flex flex-col h-[75vh] border border-outline-variant/30 opacity-90 transition-colors"
          >
            <div className="p-4 border-b border-outline-variant/30 sticky top-0 bg-surface-container-low rounded-t-xl flex justify-between items-center z-10">
              <h2 className="font-headline font-medium text-2xl text-on-surface">Done</h2>
              <span className="font-label-mono text-[11px] bg-surface-variant text-on-surface-variant px-2.5 py-0.5 rounded-full font-semibold">
                {tasks.filter((t) => t.status === "done").length}
              </span>
            </div>
            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-4">
              {tasks
                .filter((t) => t.status === "done")
                .map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => setSelectedTask(task)}
                    className="bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-lg shadow-sm hover:border-[#166534] transition-all duration-200 cursor-grab active:cursor-grabbing group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-body text-sm font-medium text-on-surface-variant line-through decoration-outline-variant/50 group-hover:text-primary transition-colors">
                        {task.title}
                      </h3>
                      <span className="material-symbols-outlined text-[#166534] text-[18px]">
                        check_circle
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-6 border-t border-outline-variant/20 pt-2">
                      <span className="font-body text-[11px] text-outline flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">schedule</span>
                        Created {task.timeAgo || task.createdAt}
                      </span>
                      <span className="font-label-mono text-xs text-outline font-semibold">{task.id}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Command Bar */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background via-background/90 to-transparent flex justify-center pb-8 z-20 pointer-events-none">
        <div className="w-full max-w-[800px] bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg p-2 pointer-events-auto flex items-center gap-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <div className="flex items-center gap-1 pl-2 pr-4 border-r border-outline-variant/30">
            <div className="relative">
              <button
                onClick={() => setModeDropdownOpen(!modeDropdownOpen)}
                className="flex items-center gap-1 font-body text-xs font-bold text-secondary hover:text-on-surface bg-surface-container px-2.5 py-1 rounded transition-colors cursor-pointer"
              >
                {selectedMode} <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </button>
              {modeDropdownOpen && (
                <div className="absolute bottom-full left-0 mb-1 w-36 bg-surface-container-lowest border border-outline-variant rounded shadow-md z-50">
                  <div className="p-1">
                    {["Auto", "Routines", "Backlog", "Run"].map((mode) => (
                      <div
                        key={mode}
                        onClick={() => {
                          setSelectedMode(mode);
                          setModeDropdownOpen(false);
                        }}
                        className="px-2 py-1.5 text-xs hover:bg-surface-variant rounded cursor-pointer flex items-center gap-2 font-medium"
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          {mode === "Auto" ? "auto_mode" : mode === "Routines" ? "schedule" : mode === "Backlog" ? "view_kanban" : "play_arrow"}
                        </span>
                        {mode}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <input
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-on-surface placeholder:text-outline p-2 h-10 w-full outline-none"
            placeholder="Ask Hatus Browser to browse, click, or extract..."
            type="text"
            value={commandText}
            onChange={(e) => setCommandText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreateTask()}
          />
          <div className="pr-1 flex items-center">
            <button
              onClick={handleCreateTask}
              className="bg-primary text-on-primary hover:bg-primary/95 transition-colors px-4 py-2 rounded-lg font-button text-xs font-semibold flex items-center gap-2 h-10 cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">send</span> Create Task
            </button>
          </div>
        </div>
      </div>

      {/* Render TaskDetailModal if selected */}
      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}

      {/* Reusable custom styled Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
