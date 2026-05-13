import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { flashcards, weakTopics } from "@/lib/mock-data";
import { RefreshCw, Check, RotateCcw, Flame, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_app/revision")({
  head: () => ({
    meta: [
      { title: "Revision — AdaptiveLearn" },
      { name: "description", content: "Spaced repetition flashcards and daily revision missions." },
    ],
  }),
  component: Revision,
});

function Revision() {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = flashcards[idx % flashcards.length];

  function rate(known: boolean) {
    setFlipped(false);
    setIdx((i) => i + 1);
  }

  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs font-mono text-primary uppercase tracking-widest">Spaced Repetition</div>
          <h1 className="text-3xl font-bold tracking-tight">Revision Lab</h1>
          <p className="text-muted-foreground text-sm mt-1">Aria surfaces what you're about to forget.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-mono">
          <Flame className="size-4 text-destructive" />
          <span>3 / 12 reviewed today</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Flashcard */}
        <div className="lg:col-span-2">
          <div
            onClick={() => setFlipped((f) => !f)}
            className="glass-panel rounded-3xl p-12 min-h-[340px] cursor-pointer flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.01] glow-border"
          >
            <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
              {flipped ? "ANSWER" : "QUESTION"} · CARD {(idx % flashcards.length) + 1}
            </div>
            <div className="text-2xl font-bold max-w-md">{flipped ? card.back : card.front}</div>
            <div className="text-xs text-muted-foreground mt-6 inline-flex items-center gap-1">
              <RotateCcw className="size-3" /> Click to flip
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <button onClick={() => rate(false)} className="py-3 rounded-xl bg-destructive/15 text-destructive font-semibold hover:bg-destructive/20">
              Forgot
            </button>
            <button onClick={() => rate(false)} className="py-3 rounded-xl bg-muted font-semibold hover:bg-muted/70">
              Hard
            </button>
            <button onClick={() => rate(true)} className="py-3 rounded-xl bg-accent/15 text-accent font-semibold hover:bg-accent/20 inline-flex items-center justify-center gap-2">
              <Check className="size-4" /> Got it
            </button>
          </div>
        </div>

        {/* Daily Mission + weak topics */}
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 border border-primary/30 shadow-glow">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="size-4 text-primary" />
              <h3 className="font-bold">Today's mission</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Review 12 cards across your weakest 2 topics.</p>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden mb-3">
              <div className="h-full bg-primary" style={{ width: "25%" }} />
            </div>
            <div className="text-xs font-mono text-muted-foreground">3 / 12 complete · +120 XP on finish</div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <RefreshCw className="size-4 text-secondary" />
              <h3 className="font-bold text-sm">Auto-queued from weak topics</h3>
            </div>
            <div className="space-y-2">
              {weakTopics.map((w) => (
                <div key={w.topic} className="p-3 rounded-xl bg-muted/40">
                  <div className="text-sm font-medium">{w.topic}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{w.lastScore}% · scheduled today</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
