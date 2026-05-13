import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Mic, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_app/tutor")({
  head: () => ({
    meta: [
      { title: "AI Tutor — AdaptiveLearn" },
      { name: "description", content: "Chat with Aria, your AI tutor." },
    ],
  }),
  component: Tutor,
});

const seedReplies = [
  "Great question! Let's break it down step by step.\n\n1. Start by identifying the variables\n2. Apply the relevant equation\n3. Solve and verify the units",
  "Think of it this way — entropy is like a messy desk. Without effort, it tends to get more disordered.",
  "Want me to show a worked example or do a quick quiz on this?",
];

function Tutor() {
  const [mode, setMode] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [msgs, setMsgs] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi Alex! I'm Aria. What concept should we tackle today?" },
  ]);
  const [input, setInput] = useState("");

  function send(text?: string) {
    const t = (text ?? input).trim();
    if (!t) return;
    setMsgs((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "ai", text: seedReplies[Math.floor(Math.random() * seedReplies.length)] }]);
    }, 600);
  }

  const suggestions = [
    "Explain Schrödinger's equation",
    "Quiz me on derivatives",
    "Why is entropy always increasing?",
  ];

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto h-[calc(100vh-3rem)] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-[var(--gradient-brand)] grid place-items-center text-background font-bold shadow-glow">
            AI
          </div>
          <div>
            <h1 className="text-2xl font-bold">Aria — AI Tutor</h1>
            <div className="text-xs text-accent font-mono uppercase tracking-widest">◆ Online · multimodal</div>
          </div>
        </div>
        <div className="flex gap-1 glass-panel rounded-full p-1">
          {(["Beginner", "Intermediate", "Advanced"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors ${
                mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 glass-panel rounded-3xl p-6 overflow-y-auto space-y-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`size-8 rounded-full shrink-0 ${m.role === "user" ? "bg-secondary/30" : "bg-[var(--gradient-brand)]"}`} />
            <div
              className={`p-4 rounded-2xl text-sm max-w-[75%] whitespace-pre-line ${
                m.role === "user" ? "bg-secondary/15 rounded-tr-none" : "bg-muted rounded-tl-none"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-muted/70 text-muted-foreground border border-border inline-flex items-center gap-1.5"
          >
            <Sparkles className="size-3 text-primary" /> {s}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button className="size-11 rounded-full bg-muted grid place-items-center hover:bg-muted/70" aria-label="Voice">
          <Mic className="size-4 text-muted-foreground" />
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={`Ask in ${mode.toLowerCase()} mode…`}
          className="flex-1 px-4 py-3 bg-muted rounded-full outline-none focus:ring-2 focus:ring-primary/50 text-sm"
        />
        <button
          onClick={() => send()}
          className="size-11 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-glow hover:opacity-90"
          aria-label="Send"
        >
          <Send className="size-4" />
        </button>
      </div>
    </div>
  );
}
