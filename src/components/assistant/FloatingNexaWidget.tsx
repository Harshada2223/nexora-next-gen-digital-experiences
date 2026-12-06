"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bot, Maximize2, Send, Sparkles, X } from "lucide-react";
import { useNexora } from "@/context/NexoraContext";
import { generateId } from "@/lib/utils";
import type { AssistantAction, ChatMessage } from "@/types/nexora";

export function FloatingNexaWidget() {
  const pathname = usePathname();
  const router = useRouter();
  const { preferences, updatePreferences, logEvent } = useNexora();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "quick_welcome",
      role: "assistant",
      content:
        "Hi! I'm NEXA. Ask me to explain any feature, recommend workflows, or reshape your interface instantly.",
      timestamp: new Date().toISOString(),
      mode: "demo",
      actions: [
        { label: "Open Studio", route: "/studio" },
        {
          label: "Toggle Contrast",
          presetPatch: { highContrast: !preferences.highContrast },
        },
      ],
    },
  ]);

  // Hide floating widget on the dedicated /assistant page
  if (pathname === "/assistant") return null;

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: generateId("msg"),
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    logEvent("assistant_query", "Quick NEXA Query", trimmed);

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
          id: generateId("msg"),
          role: "assistant",
          content:
            data.reply ||
            "I'm ready to help personalize your NEXORA experience.",
          timestamp: new Date().toISOString(),
          mode: data.mode || "demo",
          actions: data.actions,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: generateId("msg"),
          role: "assistant",
          content:
            "I ran into a temporary connection issue. You can also open the full NEXA workspace.",
          timestamp: new Date().toISOString(),
          mode: "demo",
          actions: [{ label: "Open NEXA Workspace", route: "/assistant" }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleAction(action: AssistantAction) {
    if (action.presetPatch) {
      updatePreferences(action.presetPatch, `NEXA applied: ${action.label}`);
    }
    if (action.route) {
      setOpen(false);
      router.push(action.route);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <section
          aria-label="NEXA Quick Assistant"
          className="nexora-glass flex h-[430px] w-[340px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-nexora-border/40 bg-nexora-elevated/80 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-nexora-accent to-nexora-secondary text-white">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-nexora-text">NEXA</p>
                <p className="text-[11px] text-nexora-cyan">
                  Adaptive AI Copilot
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href="/assistant"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-nexora-muted hover:bg-nexora-surface hover:text-nexora-text"
                title="Expand to full NEXA workspace"
                aria-label="Expand to full NEXA workspace"
              >
                <Maximize2 className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-nexora-muted hover:bg-nexora-surface hover:text-nexora-text"
                aria-label="Close NEXA quick chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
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
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-nexora-accent px-3.5 py-2 text-xs text-white"
                      : "max-w-[90%] space-y-2 rounded-2xl rounded-bl-sm border border-nexora-border/50 bg-nexora-elevated/70 px-3.5 py-2.5 text-xs text-nexora-text"
                  }
                >
                  <p className="leading-relaxed">{msg.content}</p>
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.actions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() => handleAction(act)}
                          className="rounded-lg border border-nexora-accent/40 bg-nexora-accent/15 px-2 py-1 text-[11px] font-medium text-nexora-cyan transition hover:bg-nexora-accent/25"
                        >
                          {act.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <p className="text-xs text-nexora-muted">NEXA is thinking...</p>
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-nexora-border/40 bg-nexora-surface/70 p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask NEXA anything..."
              aria-label="Ask NEXA anything"
              className="flex-1 rounded-xl border border-nexora-border/50 bg-nexora-bg/70 px-3 py-2 text-xs text-nexora-text placeholder:text-nexora-muted focus:border-nexora-cyan focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message to NEXA"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-nexora-accent text-white transition hover:opacity-90 disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open NEXA AI Assistant"
          className="group inline-flex items-center gap-2.5 rounded-full border border-nexora-accent/50 bg-gradient-to-r from-nexora-accent to-nexora-secondary px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-nexora-accent/30 transition hover:scale-[1.03]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Ask NEXA</span>
        </button>
      )}
    </div>
  );
}
