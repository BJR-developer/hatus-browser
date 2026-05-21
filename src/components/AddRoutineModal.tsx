"use client";

import { useState } from "react";

interface AddRoutineModalProps {
  onClose: () => void;
  onCreate: (name: string, frequency: string, time: string, action: string, active: boolean) => void;
}

export default function AddRoutineModal({ onClose, onCreate }: AddRoutineModalProps) {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [startTime, setStartTime] = useState("08:00");
  const [action, setAction] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter a routine name!");
      return;
    }
    if (!action.trim()) {
      setError("Please enter the automation instructions!");
      return;
    }

    setError(null);
    onCreate(name, frequency, startTime, action, isActive);
  };

  return (
    <div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Dialog Container */}
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest w-full max-w-2xl rounded-xl shadow-lg border border-outline-variant flex flex-col overflow-hidden max-h-[90vh] animate-scale-in"
      >
        {/* Dialog Header */}
        <div className="flex items-center justify-between p-6 border-b border-outline-variant bg-surface-bright flex-shrink-0">
          <div>
            <h2 className="text-headline text-2xl font-bold text-primary" id="dialog-title">
              New Routine
            </h2>
            <p className="font-body text-sm text-on-surface-variant mt-1">
              Configure automated tasks and schedules.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="text-on-surface-variant hover:text-on-surface transition-colors rounded-full p-2 hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Dialog Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Error Banner */}
          {error && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-error/20 bg-error-container text-on-error-container animate-shake">
              <span className="material-symbols-outlined text-[20px] text-error shrink-0">error</span>
              <p className="font-body text-xs font-semibold">{error}</p>
            </div>
          )}

          {/* Routine Name */}
          <div>
            <label className="block font-label text-sm font-semibold text-on-surface mb-2" htmlFor="routine-name">
              Routine Name
            </label>
            <input
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              id="routine-name"
              placeholder="e.g., Facebook Message Scanner"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Frequency Dropdown */}
            <div>
              <label className="block font-label text-sm font-semibold text-on-surface mb-2" htmlFor="frequency">
                Frequency
              </label>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 pr-10 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                  id="frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Custom">Custom</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                  arrow_drop_down
                </span>
              </div>
            </div>

            {/* Start Time */}
            <div>
              <label className="block font-label text-sm font-semibold text-on-surface mb-2" htmlFor="start-time">
                Start Time
              </label>
              <div className="relative">
                <input
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                  id="start-time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Instructions Textarea */}
          <div>
            <label className="block font-label text-sm font-semibold text-on-surface mb-2" htmlFor="action-command">
              Instructions
            </label>
            <textarea
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors resize-y"
              id="action-command"
              placeholder="e.g., Navigate to 'https://facebook.com/messages', locate the conversation container, scroll down, scan for unread tags, and extract the text content of the latest 5 incoming messages."
              rows={4}
              value={action}
              onChange={(e) => setAction(e.target.value)}
            />
          </div>

          {/* Active Status Toggle */}
          <div className="flex items-center justify-between border-t border-outline-variant/30 pt-4">
            <div>
              <span className="block font-label text-sm font-semibold text-on-surface">Enable Automation</span>
              <span className="block font-body text-xs text-on-surface-variant">Activate this routine immediately to start running on the scheduled cadence.</span>
            </div>
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                isActive ? "bg-primary" : "bg-surface-container-high"
              }`}
              role="switch"
              aria-checked={isActive}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest shadow ring-0 transition duration-200 ease-in-out ${
                  isActive ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Dialog Footer */}
        <div className="flex items-center justify-end gap-4 p-6 border-t border-outline-variant bg-surface-bright flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg border border-outline text-on-surface font-button text-xs font-semibold hover:bg-surface-container-low focus:outline-none transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-primary text-on-primary font-button text-xs font-semibold hover:bg-primary-container hover:text-on-primary-container focus:outline-none transition-colors shadow-sm cursor-pointer"
          >
            Create Routine
          </button>
        </div>
      </form>
    </div>
  );
}
