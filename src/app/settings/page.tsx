"use client";

import { useState } from "react";
import { Toast, ConfirmDialog } from "@/components/ToastAndModal";

type SettingsTab = "integrations" | "adapter";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("integrations");
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" | "warning" } | null>(null);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  // Voice State variables
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceProvider, setVoiceProvider] = useState("elevenlabs");
  const [voiceApiKey, setVoiceApiKey] = useState("sk_test_1234567890");
  const [showVoiceKey, setShowVoiceKey] = useState(false);
  const [voiceInstructions, setVoiceInstructions] = useState(
    "Always call me Boss. Wait for task completion before notifying..."
  );

  // Telegram State variables
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [telegramBotToken, setTelegramBotToken] = useState("");
  const [telegramChatId, setTelegramChatId] = useState("");
  const [telegramFormat, setTelegramFormat] = useState(
    "Format alerts using MarkdownV2. Prefix all messages with 🚨 if urgency > 8."
  );

  // Adapter State variables
  const [defaultAdapter, setDefaultAdapter] = useState("opencloud");
  const [temperature, setTemperature] = useState(0.2);
  const [maxTokens, setMaxTokens] = useState(4096);
  const [fallbackAdapter, setFallbackAdapter] = useState("codecs");

  const showToast = (message: string, type: "success" | "info" | "error" | "warning" = "success") => {
    setToast({ message, type });
  };

  const handleTestConnection = () => {
    showToast(
      `Telegram Integration Connection Test: Connection successful! (Chat ID: ${telegramChatId || "Default"})`,
      "success"
    );
  };

  const handleSave = () => {
    showToast("Configuration saved successfully!", "success");
  };

  const handleDiscard = () => {
    setShowDiscardConfirm(true);
  };

  const executeDiscard = () => {
    // Simple reset mock values
    setTelegramEnabled(false);
    setTelegramBotToken("");
    setTelegramChatId("");
    setDefaultAdapter("opencloud");
    setShowDiscardConfirm(false);
    showToast("Changes discarded successfully.", "info");
  };

  return (
    <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background">
      {/* Header bar */}
      <header className="flex justify-between items-center w-full px-margin-desktop h-16 border-b border-outline-variant bg-surface flex-shrink-0">
        <h2 className="text-headline text-2xl font-bold text-primary">Settings</h2>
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

      {/* Main Double-Column Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Tab Selection Column */}
        <aside className="w-64 border-r border-outline-variant bg-surface-container-low p-6 flex flex-col gap-2 shrink-0">
          <button
            onClick={() => setActiveTab("integrations")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-button text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "integrations"
                ? "bg-secondary-container text-on-secondary-container shadow-sm"
                : "text-on-surface hover:bg-surface-container-high"
            }`}
          >
            <span className="material-symbols-outlined">extension</span>
            Integrations
          </button>
          <button
            onClick={() => setActiveTab("adapter")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-button text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "adapter"
                ? "bg-secondary-container text-on-secondary-container shadow-sm"
                : "text-on-surface hover:bg-surface-container-high"
            }`}
          >
            <span className="material-symbols-outlined">memory</span>
            Adapter Settings
          </button>
        </aside>

        {/* Right Form Content Column */}
        <div className="flex-1 overflow-y-auto p-margin-mobile md:p-margin-desktop bg-surface-bright">
          <div className="max-w-4xl mx-auto space-y-8 pb-32">
            {activeTab === "integrations" ? (
              <>
                <div>
                  <h3 className="font-headline text-3xl font-bold text-on-surface mb-2">
                    Agent Output Channels
                  </h3>
                  <p className="font-body text-sm text-secondary">
                    Configure how and where your autonomous browser pipelines deliver completion notifications and data streams.
                  </p>
                </div>

                {/* 1. Voice Notifications Section */}
                <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
                  <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-tertiary-container flex items-center justify-center text-on-tertiary-container shadow-sm">
                        <span className="material-symbols-outlined">record_voice_over</span>
                      </div>
                      <div>
                        <h4 className="font-headline text-xl font-semibold text-on-surface">
                          Voice Speak Notify
                        </h4>
                        <p className="font-body text-xs text-secondary">
                          Agents will synthesize speech upon task completion.
                        </p>
                      </div>
                    </div>
                    {/* Toggle Switch */}
                    <button
                      onClick={() => setVoiceEnabled(!voiceEnabled)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        voiceEnabled ? "bg-primary" : "bg-surface-container-high"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest shadow-sm ring-0 transition duration-200 ease-in-out ${
                          voiceEnabled ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Setup Content */}
                  {voiceEnabled && (
                    <div className="p-6 space-y-6">
                      {/* Example Output */}
                      <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant border-dashed flex items-start gap-3">
                        <span className="material-symbols-outlined text-secondary mt-0.5">
                          volume_up
                        </span>
                        <div className="flex-1">
                          <span className="font-label-mono text-[10px] text-on-surface uppercase tracking-wider block mb-1">
                            Example Output Payload
                          </span>
                          <p className="font-body text-sm text-on-surface-variant italic">
                            &quot;Hey boss, your job is completed. I have found six notifications across the requested repositories.&quot;
                          </p>
                        </div>
                      </div>

                      {/* Form Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Provider */}
                        <div className="flex flex-col gap-2">
                          <label className="font-body text-xs text-secondary font-medium">
                            Provider Selection
                          </label>
                          <div className="relative">
                            <select
                              value={voiceProvider}
                              onChange={(e) => setVoiceProvider(e.target.value)}
                              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                            >
                              <option value="elevenlabs">ElevenLabs (High Fidelity)</option>
                              <option value="deepgram">Deepgram Aura</option>
                              <option value="openai">OpenAI TTS</option>
                            </select>
                            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">
                              expand_more
                            </span>
                          </div>
                        </div>

                        {/* API Key */}
                        <div className="flex flex-col gap-2">
                          <label className="font-body text-xs text-secondary font-medium">
                            Provider API Key
                          </label>
                          <div className="relative">
                            <input
                              type={showVoiceKey ? "text" : "password"}
                              value={voiceApiKey}
                              onChange={(e) => setVoiceApiKey(e.target.value)}
                              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                            <button
                              onClick={() => setShowVoiceKey(!showVoiceKey)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-on-surface cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                {showVoiceKey ? "visibility" : "visibility_off"}
                              </span>
                            </button>
                          </div>
                        </div>

                        {/* Instructions */}
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <label className="font-body text-xs text-secondary font-medium">
                            Agent Instructions (System Prompt Injection)
                          </label>
                          <textarea
                            value={voiceInstructions}
                            onChange={(e) => setVoiceInstructions(e.target.value)}
                            className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                            placeholder="Always call me Boss. Wait for task completion before notifying..."
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </section>

                {/* 2. Messaging Integrations Section */}
                <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
                  <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#2bd7ff]/20 flex items-center justify-center text-[#005a6d] shadow-sm">
                        <span className="material-symbols-outlined">send</span>
                      </div>
                      <div>
                        <h4 className="font-headline text-xl font-semibold text-on-surface">
                          Notify on Telegram
                        </h4>
                        <p className="font-body text-xs text-secondary">
                          Send structured logs and alerts to a Telegram chat.
                        </p>
                      </div>
                    </div>
                    {/* Toggle Switch */}
                    <button
                      onClick={() => setTelegramEnabled(!telegramEnabled)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        telegramEnabled ? "bg-primary" : "bg-surface-container-high"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest shadow-sm ring-0 transition duration-200 ease-in-out ${
                          telegramEnabled ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Setup Content */}
                  {telegramEnabled && (
                    <div className="p-6 space-y-6">
                      {/* Alert Note */}
                      <div className="bg-error-container/30 border border-error-container rounded-xl p-4 flex gap-3 items-start">
                        <span className="material-symbols-outlined text-error mt-0.5 text-[20px]">
                          info
                        </span>
                        <p className="font-body text-xs text-on-surface-variant">
                          <strong className="font-semibold text-on-surface">Important Note:</strong> You
                          must message the bot first from your target Chat ID to initiate the channel
                          connection. The agent cannot message users unprompted.
                        </p>
                      </div>

                      {/* Form Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Bot Token */}
                        <div className="flex flex-col gap-2">
                          <label className="font-body text-xs text-secondary font-medium">
                            Bot Token
                          </label>
                          <input
                            type="password"
                            value={telegramBotToken}
                            onChange={(e) => setTelegramBotToken(e.target.value)}
                            className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            placeholder="e.g. 123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ"
                          />
                        </div>

                        {/* Chat ID */}
                        <div className="flex flex-col gap-2">
                          <label className="font-body text-xs text-secondary font-medium">
                            Target Chat ID
                          </label>
                          <input
                            type="text"
                            value={telegramChatId}
                            onChange={(e) => setTelegramChatId(e.target.value)}
                            className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            placeholder="e.g. -1001234567890"
                          />
                        </div>

                        {/* Formatting Instructions */}
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <label className="font-body text-xs text-secondary font-medium">
                            Formatting Instructions (Markdown/HTML)
                          </label>
                          <textarea
                            value={telegramFormat}
                            onChange={(e) => setTelegramFormat(e.target.value)}
                            className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                            placeholder="Format alerts using MarkdownV2..."
                            rows={2}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          onClick={handleTestConnection}
                          className="bg-surface-container-high text-on-surface font-button text-xs font-semibold px-4 py-2.5 rounded-xl border border-outline-variant hover:bg-surface-container-highest transition-colors cursor-pointer"
                        >
                          Test Connection
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              </>
            ) : (
              <>
                <div>
                  <h3 className="font-headline text-3xl font-bold text-on-surface mb-2">
                    LLM Adapter Configuration
                  </h3>
                  <p className="font-body text-sm text-secondary">
                    Choose which model adapters power your agentic loops, including default configurations and fallback routers.
                  </p>
                </div>

                <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Default Adapter selection */}
                    <div className="flex flex-col gap-2">
                      <label className="font-body text-xs text-secondary font-medium">
                        Default LLM Model Adapter
                      </label>
                      <div className="relative">
                        <select
                          value={defaultAdapter}
                          onChange={(e) => setDefaultAdapter(e.target.value)}
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                        >
                          <option value="cloudcode">Cloud Code (Google Gemini 1.5 Pro)</option>
                          <option value="codecs">Codecs (Anthropic Claude 3.5 Sonnet)</option>
                          <option value="opencloud">OpenCloud (GPT-4o Integration)</option>
                          <option value="openrouter">OpenRouter Gateway</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">
                          expand_more
                        </span>
                      </div>
                    </div>

                    {/* Fallback Adapter selection */}
                    <div className="flex flex-col gap-2">
                      <label className="font-body text-xs text-secondary font-medium">
                        Fallback Model Router
                      </label>
                      <div className="relative">
                        <select
                          value={fallbackAdapter}
                          onChange={(e) => setFallbackAdapter(e.target.value)}
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                        >
                          <option value="cloudcode">Cloud Code (Google Gemini 1.5 Pro)</option>
                          <option value="codecs">Codecs (Anthropic Claude 3.5 Sonnet)</option>
                          <option value="opencloud">OpenCloud (GPT-4o Integration)</option>
                          <option value="openrouter">OpenRouter Gateway</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">
                          expand_more
                        </span>
                      </div>
                    </div>

                    {/* Temperature */}
                    <div className="flex flex-col gap-2">
                      <label className="font-body text-xs text-secondary font-medium">
                        Execution Temperature ({temperature})
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={temperature}
                        onChange={(e) => setTemperature(parseFloat(e.target.value))}
                        className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                      <div className="flex justify-between text-[10px] text-outline">
                        <span>Precise (0.0)</span>
                        <span>Balanced (0.5)</span>
                        <span>Creative (1.0)</span>
                      </div>
                    </div>

                    {/* Max Tokens */}
                    <div className="flex flex-col gap-2">
                      <label className="font-body text-xs text-secondary font-medium">
                        Max Token Output Limit
                      </label>
                      <input
                        type="number"
                        value={maxTokens}
                        onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                        className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* Action Footer */}
            <div className="flex justify-end gap-3 pt-6 border-t border-outline-variant">
              <button
                onClick={handleDiscard}
                className="px-5 py-2.5 rounded-xl font-button text-sm font-semibold text-secondary hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Discard Changes
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2.5 rounded-xl bg-primary text-on-primary font-button text-sm font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm cursor-pointer"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reusable Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Discard changes Confirmation Modal */}
      <ConfirmDialog
        isOpen={showDiscardConfirm}
        title="Discard Settings"
        message="Are you sure you want to permanently discard all unsaved edits? Your changes will be lost."
        onConfirm={executeDiscard}
        onCancel={() => setShowDiscardConfirm(false)}
      />
    </main>
  );
}
