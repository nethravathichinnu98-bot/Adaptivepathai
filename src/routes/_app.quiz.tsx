import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { sampleQuiz } from "@/lib/mock-data";
import { Check, X, ArrowRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_app/quiz")({
  head: () => ({
    meta: [
      { title: "Smart Quiz — AdaptiveLearn" },
      { name: "description", content: "AI-generated adaptive quiz." },
    ],
  }),
  component: Quiz,
});

function Quiz() {
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = sampleQuiz.questions[idx];
  const total = sampleQuiz.questions.length;

  function submit(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
  }
  function next() {
    if (idx + 1 >= total) setDone(true);
    else { setIdx(idx + 1); setPicked(null); }
  }
  function reset() {
    setIdx(0); setPicked(null); setScore(0); setDone(false);
  }

  if (done) {
    const pct = Math.round((score / total) * 100);
    return (
      <div className="p-6 lg:p-10 max-w-3xl mx-auto">
        <div className="glass-panel rounded-3xl p-10 text-center shadow-glow">
          <div className="size-20 mx-auto rounded-full bg-[var(--gradient-brand)] grid place-items-center mb-6">
            <Sparkles className="size-10 text-background" />
          </div>
          <h1 className="text-4xl font-extrabold mb-2">Quiz complete</h1>
          <p className="text-muted-foreground mb-8">You scored {score} of {total}</p>
          <div className="text-7xl font-extrabold gradient-text mb-8">{pct}%</div>
          <div className="grid grid-cols-3 gap-3 text-sm mb-8">
            <div className="glass-panel rounded-xl p-4"><div className="text-xs text-muted-foreground">Difficulty</div><div className="font-bold">{difficulty}</div></div>
            <div className="glass-panel rounded-xl p-4"><div className="text-xs text-muted-foreground">XP gained</div><div className="font-bold text-accent">+{score * 50}</div></div>
            <div className="glass-panel rounded-xl p-4"><div className="text-xs text-muted-foreground">Next level</div><div className="font-bold text-primary">{pct >= 70 ? "Hard" : "Medium"}</div></div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={reset} className="px-6 py-3 glass-panel rounded-xl font-semibold">Retry</button>
            <Link to="/dashboard" className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow">Back to dashboard</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-mono text-primary uppercase tracking-widest">{sampleQuiz.topic}</div>
          <h1 className="text-2xl font-bold">Smart Quiz</h1>
        </div>
        <div className="flex gap-1 glass-panel rounded-full p-1">
          {(["Easy", "Medium", "Hard"] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors ${
                difficulty === d ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-primary transition-all" style={{ width: `${((idx + 1) / total) * 100}%` }} />
      </div>

      <div className="glass-panel rounded-3xl p-8">
        <div className="text-xs font-mono text-muted-foreground mb-3">QUESTION {idx + 1} OF {total}</div>
        <h2 className="text-xl font-bold mb-6">{q.q}</h2>
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correct;
            const isPicked = picked === i;
            const show = picked !== null;
            return (
              <button
                key={i}
                onClick={() => submit(i)}
                disabled={show}
                className={`w-full p-4 rounded-xl text-left flex items-center justify-between transition-all border ${
                  show && isCorrect
                    ? "border-accent bg-accent/10"
                    : show && isPicked
                    ? "border-destructive bg-destructive/10"
                    : "border-border bg-muted/40 hover:border-primary/40 hover:bg-muted"
                }`}
              >
                <span className="text-sm">{opt}</span>
                {show && isCorrect && <Check className="size-4 text-accent" />}
                {show && isPicked && !isCorrect && <X className="size-4 text-destructive" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 animate-fade-in">
            <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Explanation</div>
            <p className="text-sm text-muted-foreground">{q.explain}</p>
          </div>
        )}

        {picked !== null && (
          <button
            onClick={next}
            className="mt-6 w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow inline-flex items-center justify-center gap-2"
          >
            {idx + 1 >= total ? "Finish" : "Next question"} <ArrowRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}
