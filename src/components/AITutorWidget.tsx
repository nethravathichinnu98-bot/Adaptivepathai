import { useState } from "react";
import { Sparkles, Send, X, Mic } from "lucide-react";

const sampleReplies = [
  "Think of entropy like a messy room — it naturally tends to disorder unless you put energy in to organize it.",
  "Great question! Let me break it down step by step. First, identify the variables involved…",
  "I noticed you're struggling with this concept. Want me to switch to Beginner mode?",
];

export function AITutorWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi! I'm Aria, your AI tutor. Ask me anything — concepts, formulas, or just say 'explain like I'm 10'." },
  ]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");

  function send() {
    if (!input.trim()) return;
    const userText = input;
    setMessages((m) => [...m, { role: "user", text: userText }]);
    setInput("");
    setTimeout(() => {
      const reply = sampleReplies[Math.floor(Math.random() * sampleReplies.length)];
      setMessages((m) => [...m, { role: "ai", text: reply }]);
    }, 700);
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] glass-panel rounded-3xl shadow-glow flex flex-col h-[520px] animate-fade-in">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-full bg-[var(--gradient-brand)] grid place-items-center text-xs font-bold text-background">
                AI
              </div>
              <div>
                <div className="text-sm font-semibold">Aria Tutor</div>
                <div className="text-[10px] text-accent font-mono uppercase tracking-widest">Online</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground" aria-label="Close tutor">
              <X className="size-4" />
            </button>
          </div>

          <div className="px-4 py-2 border-b border-border flex gap-1">
            {(["Beginner", "Intermediate", "Advanced"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md transition-colors ${
                  mode === m ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`size-7 rounded-full shrink-0 ${m.role === "user" ? "bg-secondary/30" : "bg-[var(--gradient-brand)]"}`} />
                <div
                  className={`p-3 rounded-2xl text-sm max-w-[80%] ${
                    m.role === "user"
                      ? "bg-secondary/15 rounded-tr-none text-foreground"
                      : "bg-muted rounded-tl-none text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-border flex items-center gap-2">
            <button className="size-9 grid place-items-center rounded-full bg-muted hover:bg-muted/80" aria-label="Voice input">
              <Mic className="size-4 text-muted-foreground" />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask Aria…"
              className="flex-1 bg-muted rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button
              onClick={send}
              className="size-9 grid place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90"
              aria-label="Send"
            >
              <Send className="size-4" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 size-14 rounded-full bg-[var(--gradient-brand)] grid place-items-center shadow-glow hover:scale-105 transition-transform animate-float"
        aria-label="Open AI tutor"
      >
        <Sparkles className="size-6 text-background" />
      </button>
    </>
  );
}
