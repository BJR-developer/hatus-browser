"use client";

import { useState } from "react";
import AddRoutineModal from "@/components/AddRoutineModal";
import { Toast, ConfirmDialog } from "@/components/ToastAndModal";

interface Routine {
  id: string;
  name: string;
  frequency: string;
  startTime: string;
  action: string;
  active: boolean;
  icon: string;
}

export default function RoutinesPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" | "warning" } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Routine | null>(null);

  const [routines, setRoutines] = useState<Routine[]>([
    {
      id: "ROT-01",
      name: "Check Facebook Notifications",
      frequency: "Daily",
      startTime: "07:00 AM",
      action: "Scrape notifications and summarize unread items",
      active: true,
      icon: "notifications_active",
    },
    {
      id: "ROT-02",
      name: "LinkedIn Connection Requests",
      frequency: "Weekdays",
      startTime: "09:00 AM",
      action: "Send connection invites with limit 20",
      active: false,
      icon: "group_add",
    },
  ]);

  const showToast = (message: string, type: "success" | "info" | "error" | "warning" = "success") => {
    setToast({ message, type });
  };

  const handleAddRoutine = (
    name: string,
    frequency: string,
    time: string,
    action: string,
    active: boolean
  ) => {
    // Formats a standard 12-hour time for simple output matching the screen
    const [hours, minutes] = time.split(":");
    const hourNum = parseInt(hours);
    const suffix = hourNum >= 12 ? "PM" : "AM";
    const formattedHour = hourNum % 12 || 12;
    const formattedTime = `${formattedHour}:${minutes} ${suffix}`;

    const newRoutine: Routine = {
      id: `ROT-0${routines.length + 1}`,
      name,
      frequency,
      startTime: formattedTime,
      action,
      active,
      icon: "task_alt",
    };

    setRoutines([newRoutine, ...routines]);
    setIsAddOpen(false);
    showToast(`Routine "${name}" created successfully!`, "success");
  };

  const handleToggleActive = (id: string) => {
    const routine = routines.find((r) => r.id === id);
    if (!routine) return;
    const nextActive = !routine.active;

    setRoutines(
      routines.map((r) => (r.id === id ? { ...r, active: nextActive } : r))
    );
    showToast(
      `Routine "${routine.name}" ${nextActive ? "activated" : "paused"}.`,
      nextActive ? "success" : "info"
    );
  };

  const handleRunNow = (name: string) => {
    showToast(`Routine "${name}" manually triggered! Check execution logs shortly.`, "success");
  };

  return (
    <main className="flex-1 flex flex-col h-full overflow-hidden bg-surface relative">
      {/* Page Header */}
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-6 shrink-0 bg-surface z-10 border-b border-outline-variant">
        <div>
          <h2 className="text-headline font-bold text-3xl text-on-surface">Routines</h2>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Manage and monitor automated tasks.
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container py-2.5 px-5 rounded-lg font-button text-xs font-semibold transition-colors shadow-sm cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">add_task</span>
          Add Routine
        </button>
      </div>

      {/* Scrollable Content Canvas */}
      <div className="flex-1 overflow-y-auto p-margin-mobile md:p-margin-desktop pb-32">
        <div className="max-w-6xl mx-auto space-y-4">
          {routines.map((routine) => (
            <div
              key={routine.id}
              className={`bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:border-primary transition-all duration-200 group flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                !routine.active ? "opacity-75" : ""
              }`}
            >
              <div className="flex items-start md:items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    routine.active
                      ? "bg-tertiary-fixed text-on-tertiary-fixed"
                      : "bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  <span className="material-symbols-outlined">{routine.icon}</span>
                </div>
                <div>
                  <h3 className="text-headline text-lg font-semibold text-on-surface flex items-center gap-2">
                    {routine.name}
                    <span
                      onClick={() => handleToggleActive(routine.id)}
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                        routine.active
                          ? "bg-[#cae6ff] text-[#001e2f]"
                          : "bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      {routine.active ? "Active" : "Paused"}
                    </span>
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-on-surface-variant">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>
                      {routine.frequency} at {routine.startTime}
                    </span>
                    <span className="hidden md:inline w-1 h-1 rounded-full bg-outline-variant"></span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-outline">
                      {routine.id}
                    </span>
                  </div>
                  <p className="font-body text-xs text-on-surface-variant/80 mt-2 bg-surface-container-low/40 px-3 py-1.5 rounded-lg border border-outline-variant/20 italic">
                    Instructions: &quot;{routine.action}&quot;
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-4 md:pt-0 border-t border-outline-variant md:border-t-0 md:pl-4 justify-end">
                <button
                  onClick={() => handleRunNow(routine.name)}
                  className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
                  title="Run Now"
                >
                  <span className="material-symbols-outlined">play_arrow</span>
                </button>
                <button
                  onClick={() => handleToggleActive(routine.id)}
                  className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
                  title={routine.active ? "Pause" : "Resume"}
                >
                  <span className="material-symbols-outlined">
                    {routine.active ? "pause" : "restore"}
                  </span>
                </button>
                <button
                  onClick={() => setDeleteTarget(routine)}
                  className="p-2 text-on-surface-variant hover:text-error hover:bg-error-container rounded-lg transition-colors cursor-pointer"
                  title="Delete"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          ))}

          {routines.length === 0 && (
            <div className="text-center py-12 bg-surface-container-low rounded-xl border border-outline-variant/30">
              <span className="material-symbols-outlined text-4xl text-outline mb-2">task_alt</span>
              <p className="font-body text-sm text-secondary font-medium">No routines configured yet.</p>
            </div>
          )}
        </div>
      </div>

      {isAddOpen && (
        <AddRoutineModal onClose={() => setIsAddOpen(false)} onCreate={handleAddRoutine} />
      )}

      {/* Reusable Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Custom Reusable Confirm Dialog */}
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="Delete Routine"
        message={`Are you sure you want to permanently delete the automation routine "${deleteTarget?.name}"? It will no longer run on the schedule.`}
        onConfirm={() => {
          if (deleteTarget) {
            setRoutines(routines.filter((r) => r.id !== deleteTarget.id));
            showToast(`Routine "${deleteTarget.name}" deleted successfully.`, "success");
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </main>
  );
}
