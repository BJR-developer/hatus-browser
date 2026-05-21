"use client";

import { useState } from "react";
import Link from "next/link";

interface LogEntry {
  id: string;
  createdAt: string;
  title: string;
  status: "Success" | "Interrupted" | "Failed";
}

export default function LogsPage() {
  const [selectedRange, setSelectedRange] = useState("Last 24 Hours");
  const [rangeDropdownOpen, setRangeDropdownOpen] = useState(false);

  const logs: LogEntry[] = [
    {
      id: "HB-99201",
      createdAt: "10:42:15 AM",
      title: "Facebook Notification Check",
      status: "Success",
    },
    {
      id: "HB-99195",
      createdAt: "10:35:02 AM",
      title: "Daily Email Briefing",
      status: "Interrupted",
    },
    {
      id: "HB-99188",
      createdAt: "09:12:44 AM",
      title: "Competitor Price Scraping",
      status: "Failed",
    },
    {
      id: "HB-99182",
      createdAt: "08:45:00 AM",
      title: "Monthly Cloud Backup",
      status: "Success",
    },
  ];

  const getStatusStyles = (status: LogEntry["status"]) => {
    switch (status) {
      case "Success":
        return "bg-tertiary-container text-on-tertiary-container border border-tertiary-fixed-dim";
      case "Interrupted":
        return "bg-primary-fixed text-on-primary-fixed-variant border border-primary-fixed-dim";
      case "Failed":
        return "bg-error-container text-on-error-container border border-error/30";
      default:
        return "bg-surface-container text-on-surface";
    }
  };

  return (
    <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background relative">
      {/* Header & Filters Area */}
      <header className="px-margin-desktop py-8 border-b border-outline-variant bg-surface shrink-0 z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-headline text-3xl font-bold text-on-surface">Audit Logs</h2>
            <p className="font-body text-sm text-on-surface-variant mt-1">
              Detailed history of all Hatus Browser activities and system events.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Filter: Date Range */}
            <div className="relative">
              <button
                onClick={() => {
                  setRangeDropdownOpen(!rangeDropdownOpen);
                }}
                className="flex items-center gap-2 px-3 py-1.5 bg-surface border border-outline rounded-lg font-button text-xs text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                {selectedRange}
                <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
              </button>
              {rangeDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg z-20 overflow-hidden font-body text-xs">
                  {["Last 24 Hours", "Last 7 Days", "Last 30 Days"].map((range) => (
                    <button
                      key={range}
                      onClick={() => {
                        setSelectedRange(range);
                        setRangeDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-surface-container-high text-on-surface transition-colors cursor-pointer"
                    >
                      {range}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Log List Container */}
      <div className="flex-1 overflow-y-auto p-margin-mobile md:p-margin-desktop bg-surface-bright">
        <div className="max-w-6xl mx-auto flex flex-col gap-2 pb-32">
          {/* Log Entry Header */}
          <div className="grid grid-cols-[150px_1fr_120px] gap-4 px-5 py-3 font-label-mono text-xs text-outline border-b border-outline-variant mb-2 uppercase tracking-wider">
            <div>Created At</div>
            <div>Task Title</div>
            <div className="text-right">Status</div>
          </div>

          {/* Log Rows */}
          {logs.map((log) => (
            <Link
              key={log.id}
              href={`/logs/${log.id}`}
              className={`group grid grid-cols-[150px_1fr_120px] gap-4 items-center px-5 py-4 border rounded-xl transition-all shadow-sm cursor-pointer ${
                log.status === "Failed"
                  ? "bg-error-container/10 border-error/20 hover:border-error hover:shadow-md"
                  : "bg-surface-container-lowest border-outline-variant hover:border-primary hover:shadow-md"
              }`}
            >
              <div className="font-label-mono text-xs text-on-surface-variant">
                {log.createdAt}
              </div>
              <div className="font-body font-semibold text-sm text-on-surface group-hover:text-primary transition-colors flex items-center gap-2">
                {log.title}
                <span className="font-label-mono text-[10px] text-outline font-normal">
                  ({log.id})
                </span>
              </div>
              <div className="flex justify-end">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyles(
                    log.status
                  )}`}
                >
                  {log.status}
                </span>
              </div>
            </Link>
          ))}

          {logs.length === 0 && (
            <div className="text-center py-12 bg-surface-container-low rounded-xl border border-outline-variant/30">
              <span className="material-symbols-outlined text-4xl text-outline mb-2">history</span>
              <p className="font-body text-sm text-secondary font-medium">No matching logs found.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
