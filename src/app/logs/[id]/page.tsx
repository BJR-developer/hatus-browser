"use client";

import { use } from "react";
import Link from "next/link";

interface LogDetail {
  id: string;
  title: string;
  createdAt: string;
  duration: string;
  status: "Success" | "Interrupted" | "Failed";
  lines: Array<{
    time: string;
    type: "SYS" | "INFO" | "NAV" | "WARN" | "ACT" | "SUCCESS" | "ERROR";
    message: string;
    details?: string;
  }>;
}

const mockLogDetails: Record<string, LogDetail> = {
  "HB-99201": {
    id: "HB-99201",
    title: "Facebook Notification Check",
    createdAt: "10:42:01 AM, Oct 24",
    duration: "14.2s",
    status: "Success",
    lines: [
      { time: "10:42:01.102", type: "SYS", message: "Establishing connection to headless browser instance..." },
      { time: "10:42:01.450", type: "INFO", message: "Browser environment initialized successfully. Viewport set to 1440x900." },
      { time: "10:42:01.455", type: "INFO", message: "Loading cookies and session data for domain: facebook.com" },
      { time: "10:42:02.100", type: "NAV", message: "Navigating to https://facebook.com/notifications..." },
      { time: "10:42:02.105", type: "SYS", message: "Evaluating dynamic Javascript state details", details: "Waiting for document.readyState === 'complete'" },
      { time: "10:42:04.820", type: "INFO", message: "Page loaded. Analyzing DOM structure..." },
      { time: "10:42:05.110", type: "WARN", message: "Element selector '.jewelCount' deprecated. Falling back to alternative selector '[aria-label=\"Notifications\"]'." },
      { time: "10:42:06.050", type: "INFO", message: "Notification badge located. Status: Unread items present." },
      { time: "10:42:06.200", type: "ACT", message: "Simulating click on Notification dropdown..." },
      { time: "10:42:06.205", type: "SYS", message: "Parsing content nodes...", details: "Evaluating scripts to extract notification text nodes..." },
      { time: "10:42:08.450", type: "INFO", message: "Extracting unread notifications..." },
      {
        time: "10:42:08.455",
        type: "INFO",
        message: "Parsed notifications:",
        details: "↳ [Notification 1]: \"John Doe commented on your post.\"\n↳ [Notification 2]: \"Event starting soon: Design System Sync.\"\n↳ [Notification 3]: \"You have 2 new friend suggestions.\""
      },
      { time: "10:42:09.120", type: "INFO", message: "Found 3 new notifications. Data parsed and stored to payload." },
      { time: "10:42:09.500", type: "SYS", message: "Terminating browser session..." },
      { time: "10:42:10.005", type: "SUCCESS", message: "Task completed successfully." }
    ]
  },
  "HB-99195": {
    id: "HB-99195",
    title: "Daily Email Briefing",
    createdAt: "10:33:15 AM, Oct 24",
    duration: "105.4s",
    status: "Interrupted",
    lines: [
      { time: "10:33:15.201", type: "SYS", message: "Establishing connection to headless browser instance..." },
      { time: "10:33:15.550", type: "INFO", message: "Browser environment initialized successfully. Viewport set to 1440x900." },
      { time: "10:33:15.562", type: "INFO", message: "Loading session cookies for domain: mail.google.com" },
      { time: "10:33:16.120", type: "NAV", message: "Navigating to https://mail.google.com..." },
      { time: "10:33:19.450", type: "INFO", message: "Page loaded. Checking auth status..." },
      { time: "10:33:19.820", type: "WARN", message: "Session expired. Redirected to google accounts login flow." },
      { time: "10:33:20.100", type: "SYS", message: "Executing automated login routine..." },
      { time: "10:33:20.500", type: "ACT", message: "Focusing and typing email username..." },
      { time: "10:33:21.800", type: "ACT", message: "Clicking Next button..." },
      { time: "10:33:23.210", type: "WARN", message: "2-Factor Authentication requested by Google accounts." },
      { time: "10:33:23.220", type: "SYS", message: "Triggering human review request alert..." },
      { time: "10:33:23.230", type: "ACT", message: "Waiting for user session key / MFA authorization...", details: "Prompting user interface for secure cookie inject session." },
      { time: "10:35:00.000", type: "SYS", message: "Execution time limit reached. Execution suspended by system scheduler." },
      { time: "10:35:02.010", type: "WARN", message: "Task execution status flagged as INTERRUPTED (MFA block)." }
    ]
  },
  "HB-99188": {
    id: "HB-99188",
    title: "Competitor Price Scraping",
    createdAt: "09:11:02 AM, Oct 24",
    duration: "102.2s",
    status: "Failed",
    lines: [
      { time: "09:11:02.100", type: "SYS", message: "Establishing connection to headless browser instance..." },
      { time: "09:11:02.340", type: "INFO", message: "Browser environment initialized successfully." },
      { time: "09:11:02.820", type: "NAV", message: "Navigating to competitor e-commerce site..." },
      { time: "09:11:05.110", type: "SYS", message: "Waiting for response headers..." },
      { time: "09:11:06.400", type: "WARN", message: "Received status code 403 Forbidden. Captcha wall suspected." },
      { time: "09:11:06.450", type: "INFO", message: "Analyzing page content for Cloudflare/Datadome scripts..." },
      { time: "09:11:08.200", type: "SYS", message: "Cloudflare Turnstile script detected." },
      { time: "09:11:08.205", type: "WARN", message: "Bypassing headless browser limits not configured. Captcha solver not installed." },
      { time: "09:11:08.210", type: "ACT", message: "Attempting random bezier mouse path scroll simulation..." },
      { time: "09:11:25.000", type: "WARN", message: "Element selector '.product-price' not found in DOM." },
      { time: "09:11:26.110", type: "ERROR", message: "Automation blocked by target firewall. Failed to resolve product prices." },
      { time: "09:12:44.012", type: "SYS", message: "Terminating headless browser instance..." },
      { time: "09:12:44.015", type: "ERROR", message: "Task execution aborted. Code 403 (Forbidden Firewall)." }
    ]
  },
  "HB-99182": {
    id: "HB-99182",
    title: "Monthly Cloud Backup",
    createdAt: "08:44:10 AM, Oct 24",
    duration: "50.0s",
    status: "Success",
    lines: [
      { time: "08:44:10.100", type: "SYS", message: "Initializing backup pipeline..." },
      { time: "08:44:10.420", type: "INFO", message: "Establishing connection to AWS S3 storage buckets..." },
      { time: "08:44:11.200", type: "SYS", message: "Compressing local log databases and config payloads..." },
      { time: "08:44:12.850", type: "INFO", message: "Compression complete. File size: 12.4 MB. MD5 hash calculated." },
      { time: "08:44:13.100", type: "NAV", message: "Uploading package to backup storage server..." },
      { time: "08:44:15.000", type: "SYS", message: "Uploading chunks... 25% complete" },
      { time: "08:44:20.000", type: "SYS", message: "Uploading chunks... 50% complete" },
      { time: "08:44:25.000", type: "SYS", message: "Uploading chunks... 75% complete" },
      { time: "08:44:30.000", type: "SYS", message: "Uploading chunks... 100% complete" },
      { time: "08:44:30.400", type: "INFO", message: "Validating remote MD5 hash sum..." },
      { time: "08:44:31.000", type: "SUCCESS", message: "Remote validation passed. 12.4 MB safely written." },
      { time: "08:44:45.000", type: "SUCCESS", message: "Monthly backup archive execution completed successfully." }
    ]
  }
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LogDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const log = mockLogDetails[id] || mockLogDetails["HB-99201"];

  const getStatusColor = (status: LogDetail["status"]) => {
    switch (status) {
      case "Success":
        return "text-[#4ade80]";
      case "Interrupted":
        return "text-[#facc15]";
      case "Failed":
        return "text-[#f87171]";
      default:
        return "text-surface-bright";
    }
  };

  const getLineTypeColor = (type: string) => {
    switch (type) {
      case "SYS":
        return "text-[#60a5fa] font-bold";
      case "INFO":
        return "text-[#a78bfa] font-bold";
      case "NAV":
        return "text-[#38bdf8] font-bold";
      case "WARN":
        return "text-[#facc15] font-bold";
      case "ACT":
        return "text-[#f472b6] font-bold";
      case "SUCCESS":
        return "text-[#4ade80] font-bold";
      case "ERROR":
        return "text-[#f87171] font-bold";
      default:
        return "text-surface-bright";
    }
  };

  return (
    <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background">
      {/* Top Header bar */}
      <header className="flex justify-between items-center w-full px-margin-desktop h-16 border-b border-outline-variant bg-surface flex-shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/logs" className="text-primary font-bold hover:underline font-headline">
            Hatus Browser Logs
          </Link>
        </div>
        <div className="flex items-center gap-4 text-primary">
          <button className="hover:bg-surface-container-low transition-colors p-2 rounded-full cursor-pointer active:opacity-80">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="hover:bg-surface-container-low transition-colors p-2 rounded-full cursor-pointer active:opacity-80">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-secondary-container border border-outline-variant ml-2 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-on-secondary-container">person</span>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-margin-mobile md:p-margin-desktop bg-surface-bright">
        <div className="max-w-5xl mx-auto pb-32">
          {/* Breadcrumb */}
          <Link
            href="/logs"
            className="inline-flex items-center text-sm font-semibold text-primary hover:text-on-primary-fixed-variant transition-colors mb-6 group cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] mr-1 group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            Back to Execution Logs
          </Link>

          {/* Header Section */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-headline text-4xl font-bold text-on-surface mb-2">
                {log.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-on-surface-variant font-normal">
                <span className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                  Created At: {log.createdAt}
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant hidden md:block"></span>
                <span className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">timer</span>
                  Duration: {log.duration}
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant hidden md:block"></span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-surface-container text-on-surface border border-outline-variant font-label-mono text-[10px]">
                  Task ID: #{log.id}
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant hidden md:block"></span>
                <span className={`inline-flex items-center gap-1.5 font-bold uppercase ${getStatusColor(log.status)}`}>
                  Status: {log.status}
                </span>
              </div>
            </div>
          </div>

          {/* Terminal View Component */}
          <div className="bg-inverse-surface rounded-2xl overflow-hidden shadow-lg border border-outline flex flex-col h-[550px]">
            {/* Terminal Window Header */}
            <div className="bg-[#2c2621] border-b border-outline px-4 py-3 flex items-center justify-between flex-shrink-0 select-none">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-error border border-[#93000a]"></div>
                <div className="w-3 h-3 rounded-full bg-[#eab308] border border-[#a16207]"></div>
                <div className="w-3 h-3 rounded-full bg-[#22c55e] border border-[#15803d]"></div>
              </div>
              <div className="text-surface-variant/70 text-[12px] font-label-mono tracking-wider flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px]">terminal</span>
                agent-execution-{log.id}.log
              </div>
              <div className="w-16"></div>
            </div>

            {/* Terminal Output Area */}
            <div className="p-6 font-label-mono text-[13px] leading-relaxed text-surface-bright flex-1 overflow-y-auto terminal-scroll">
              <div className="opacity-50 mb-4">
                # Hatus Browser Execution Engine v1.0.0<br />
                # Starting task sequence for profile: [Default_User]<br />
                # Target Log Stream ID: {log.id}<br />
                ---------------------------------------------------
              </div>
              <div className="flex flex-col gap-1.5">
                {log.lines.map((line, idx) => (
                  <div key={idx} className="flex flex-col">
                    <div className="flex items-start gap-2">
                      <span className="text-on-surface-variant shrink-0">[{line.time}]</span>
                      <span className={`${getLineTypeColor(line.type)} shrink-0`}>
                        {line.type.padEnd(7)}:
                      </span>
                      <span className="text-surface-bright">{line.message}</span>
                    </div>
                    {line.details && (
                      <div className="text-surface-variant/70 pl-[135px] whitespace-pre-line">
                        {line.details}
                      </div>
                    )}
                  </div>
                ))}

                {/* Active cursor line */}
                <div className="mt-4 flex items-center">
                  <span className="text-primary-fixed font-bold mr-2">hatus@browser:~$</span>
                  <span className="w-2.5 h-4 bg-surface-bright animate-pulse inline-block"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
