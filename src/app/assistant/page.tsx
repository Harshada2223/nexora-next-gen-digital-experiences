"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bot,
  Check,
  Copy,
  RotateCcw,
  Send,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useNexora } from "@/context/NexoraContext";
import { generateId } from "@/lib/utils";
import type { AssistantAction, ChatMessage } from "@/types/nexora";

const SUGGESTED_PROMPTS = [
  "Recommend the best workflow for my goals",
  "How does NEXORA adapt the UI in real time?",
  "Enable better accessibility and readability for me",
  "Show me how live vs demo analytics work",
  "Switch me to a compact executive layout",
];

export default function AssistantPage() {
  const router = useRouter();
  const { preferences, updatePreferences, logEvent } = useNexora();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "nexa_intro",
      role: "assistant",
      content: `Hello ${preferences.name}! I'm NEXA, your contextual AI assistant inside NEXORA. I know your active preferences (${preferences.theme} mode, ${preferences.layoutMode} layout, ${preferences.interests.join(", ")}), and I can explain features, recommend workflows, or apply live UI updates directly from our chat.`,
      timestamp: new Date().toISOString(),
      mode: "demo",
      actions: [
        { label: "Open Adaptive Studio", route: "/studio" },
        { label: "Go to Smart Dashboard", route: "/dashboard" },
        {
          label: "Toggle High Contrast",
          presetPatch: { highContrast: !preferences.highContrast },
        },
      ],
    },
  ]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: generateId("usr"),
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    logEvent("assistant_query", "Asked NEXA", trimmed, "/assistant");

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, preferences }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: generateId("nexa"),
          role: "assistant",
          content:
            data.reply ||
            "I'm here to help you navigate and personalize NEXORA.",
          timestamp: new Date().toISOString(),
          mode: data.mode || "demo",
          actions: data.actions,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: generateId("nexa"),
          role: "assistant",
          content:
            "I couldn't reach the assistant API endpoint, so please try again or explore the Adaptive Studio directly.",
          timestamp: new Date().toISOString(),
          mode: "demo",
          actions: [{ label: "Open Adaptive Studio", route: "/studio" }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleAction(action: AssistantAction) {
    if (action.presetPatch) {
      updatePreferences(action.presetPatch, `NEXA action: ${action.label}`);
    }
    if (action.route) {
      router.push(action.route);
    }
  }

  function handleCopy(id: string, content: string) {
    navigator.clipboard?.writeText(content).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3 py-1 text-xs font-semibold text-nexora-cyan">
            <Bot className="h-3.5 w-3.5" />
            <span>NEXA Adaptive Copilot</span>
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-nexora-text">
            Intelligent Guidance &amp; Live UI Commands
          </h1>
          <p className="mt-1 text-sm text-nexora-muted">
            Runs seamlessly on NEXORA&apos;s contextual demo engine or connects
            automatically when{" "}
            <code className="rounded bg-nexora-elevated px-1.5 py-0.5 font-mono text-xs text-nexora-cyan">
              GEMINI_API_KEY
            </code>{" "}
            or{" "}
            <code className="rounded bg-nexora-elevated px-1.5 py-0.5 font-mono text-xs text-nexora-cyan">
              OPENAI_API_KEY
            </code>{" "}
            is provided.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMessages((prev) => prev.slice(0, 1))}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-nexora-border/60 bg-nexora-surface px-3.5 py-2 text-xs font-semibold text-nexora-text hover:border-nexora-cyan"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Chat</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Conversation Area */}
        <section
          aria-label="NEXA Conversation"
          className="nexora-glass flex h-[600px] flex-col overflow-hidden rounded-3xl lg:col-span-8"
        >
          <div className="flex items-center justify-between border-b border-nexora-border/40 bg-nexora-elevated/60 px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-nexora-accent to-nexora-secondary text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-nexora-text">
                  NEXA Assistant
                </p>
                <p className="text-xs text-nexora-cyan">
                  Synced with {preferences.name}&apos;s profile
                </p>
              </div>
            </div>
            <span className="rounded-full border border-nexora-border/60 bg-nexora-bg/60 px-2.5 py-1 font-mono text-[11px] text-nexora-muted">
              {messages[messages.length - 1]?.mode === "live-ai"
                ? "Live AI API"
                : "Contextual Demo Engine"}
            </span>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === "user" ? "flex justify-end" : "flex justify-start"
                }
              >
                <div
                  className={
                    msg.role === "user"
                      ? "max-w-[82%] rounded-2xl rounded-br-sm bg-gradient-to-r from-nexora-accent to-nexora-secondary px-4 py-3 text-sm text-white shadow-md"
                      : "max-w-[88%] space-y-3 rounded-2xl rounded-bl-sm border border-nexora-border/50 bg-nexora-surface/90 p-4 text-sm text-nexora-text"
                  }
                >
                  <p className="leading-relaxed">{msg.content}</p>

                  {msg.role === "assistant" && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-2">
                        {msg.actions?.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => handleAction(act)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-nexora-accent/40 bg-nexora-accent/15 px-3 py-1.5 text-xs font-semibold text-nexora-cyan transition hover:bg-nexora-accent/25"
                          >
                            <Wand2 className="h-3 w-3" />
                            <span>{act.label}</span>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.id, msg.content)}
                        aria-label="Copy response"
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-nexora-muted hover:text-nexora-text"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-nexora-border/50 bg-nexora-surface px-4 py-2.5 text-xs text-nexora-cyan">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span>NEXA is synthesizing a personalized response...</span>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2.5 border-t border-nexora-border/40 bg-nexora-elevated/40 p-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask NEXA about features, recommendations, or UI changes..."
              aria-label="Ask NEXA"
              className="flex-1 rounded-xl border border-nexora-border/60 bg-nexora-bg/80 px-4 py-2.5 text-sm text-nexora-text placeholder:text-nexora-muted focus:border-nexora-cyan focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-nexora-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </section>

        {/* Prompt Suggestions & Context Sidebar */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="nexora-glass rounded-3xl p-5">
            <h2 className="font-display text-base font-bold text-nexora-text">
              Suggested Prompts
            </h2>
            <p className="mt-1 text-xs text-nexora-muted">
              Click any prompt to test NEXA&apos;s contextual intelligence.
            </p>
            <div className="mt-4 space-y-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="w-full rounded-xl border border-nexora-border/50 bg-nexora-bg/60 px-3.5 py-2.5 text-left text-xs font-medium text-nexora-text transition hover:border-nexora-cyan hover:text-nexora-cyan"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="nexora-glass rounded-3xl p-5">
            <h2 className="font-display text-base font-bold text-nexora-text">
              Active Context Fed to NEXA
            </h2>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-nexora-muted">User</dt>
                <dd className="font-semibold text-nexora-text">
                  {preferences.name}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-nexora-muted">Theme</dt>
                <dd className="font-semibold capitalize text-nexora-text">
                  {preferences.theme}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-nexora-muted">Layout</dt>
                <dd className="font-semibold capitalize text-nexora-cyan">
                  {preferences.layoutMode}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-nexora-muted">Contrast</dt>
                <dd className="font-semibold text-nexora-text">
                  {preferences.highContrast ? "High Contrast" : "Standard"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-nexora-muted">Interests</dt>
                <dd className="max-w-[170px] truncate font-semibold text-nexora-text">
                  {preferences.interests.join(", ")}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
