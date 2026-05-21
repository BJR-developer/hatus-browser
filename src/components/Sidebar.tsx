"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isTasksActive = pathname === "/" || pathname.startsWith("/tasks");
  const isRoutinesActive = pathname.startsWith("/routines");
  const isLogsActive = pathname.startsWith("/logs");
  const isSettingsActive = pathname.startsWith("/settings");

  return (
    <aside className="w-20 hover:w-64 transition-[width] duration-300 ease-in-out bg-surface dark:bg-surface-dim border-r border-outline-variant dark:border-outline flex flex-col items-center py-6 shrink-0 z-30 group overflow-hidden h-screen">
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-10 w-full justify-start pl-[20px] pr-2">
        <div className="w-10 h-10 bg-gradient-to-tr from-[#964407] to-[#eab308] rounded-xl flex items-center justify-center shrink-0 shadow-md border border-[#dbc1b5]/30">
          <span className="text-white font-headline font-bold text-lg tracking-wider">H</span>
        </div>
        <span className="font-headline font-bold text-lg text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-x-[-10px] group-hover:translate-x-0 pointer-events-none pl-1">
          Hatus Browser
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2 w-full px-3">
        {/* Tasks (Kanban) */}
        <Link
          href="/"
          className={`flex items-center gap-4 p-3 pl-4 rounded-xl transition-colors w-full ${
            isTasksActive
              ? "bg-secondary-container text-on-secondary-container font-semibold shadow-sm"
              : "text-on-surface hover:bg-surface-container-highest"
          }`}
        >
          <span
            className="material-symbols-outlined shrink-0 text-[24px]"
            style={{ fontVariationSettings: isTasksActive ? "'FILL' 1" : "'FILL' 0" }}
          >
            view_kanban
          </span>
          <span className="font-button text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-x-[-10px] group-hover:translate-x-0 pointer-events-none">
            Tasks
          </span>
        </Link>

        {/* Routines */}
        <Link
          href="/routines"
          className={`flex items-center gap-4 p-3 pl-4 rounded-xl transition-colors w-full ${
            isRoutinesActive
              ? "bg-secondary-container text-on-secondary-container font-semibold shadow-sm"
              : "text-on-surface hover:bg-surface-container-highest"
          }`}
        >
          <span
            className="material-symbols-outlined shrink-0 text-[24px]"
            style={{ fontVariationSettings: isRoutinesActive ? "'FILL' 1" : "'FILL' 0" }}
          >
            schedule
          </span>
          <span className="font-button text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-x-[-10px] group-hover:translate-x-0 pointer-events-none">
            Routines
          </span>
        </Link>

        {/* Logs */}
        <Link
          href="/logs"
          className={`flex items-center gap-4 p-3 pl-4 rounded-xl transition-colors w-full ${
            isLogsActive
              ? "bg-secondary-container text-on-secondary-container font-semibold shadow-sm"
              : "text-on-surface hover:bg-surface-container-highest"
          }`}
        >
          <span
            className="material-symbols-outlined shrink-0 text-[24px]"
            style={{ fontVariationSettings: isLogsActive ? "'FILL' 1" : "'FILL' 0" }}
          >
            history
          </span>
          <span className="font-button text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-x-[-10px] group-hover:translate-x-0 pointer-events-none">
            Logs
          </span>
        </Link>
      </nav>

      {/* Footer Settings */}
      <div className="mt-auto w-full px-3">
        <Link
          href="/settings"
          className={`flex items-center gap-4 p-3 pl-4 rounded-xl transition-colors w-full ${
            isSettingsActive
              ? "bg-secondary-container text-on-secondary-container font-semibold shadow-sm"
              : "text-on-surface hover:bg-surface-container-highest"
          }`}
        >
          <span
            className="material-symbols-outlined shrink-0 text-[24px]"
            style={{ fontVariationSettings: isSettingsActive ? "'FILL' 1" : "'FILL' 0" }}
          >
            settings
          </span>
          <span className="font-button text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-x-[-10px] group-hover:translate-x-0 pointer-events-none">
            Settings
          </span>
        </Link>
      </div>
    </aside>
  );
}
