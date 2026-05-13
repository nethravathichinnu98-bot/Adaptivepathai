import { createFileRoute } from "@tanstack/react-router";
import { leaderboard, badges } from "@/lib/mock-data";
import { Trophy, Flame, Lock } from "lucide-react";

export const Route = createFileRoute("/_app/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — AdaptiveLearn" },
      { name: "description", content: "See where you rank in your cohort." },
    ],
  }),
  component: Leaderboard,
});

function Leaderboard() {
  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div>
        <div className="text-xs font-mono text-primary uppercase tracking-widest">Gamification</div>
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard & Achievements</h1>
        <p className="text-muted-foreground text-sm mt-1">Compete, collect, and keep your streak alive.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Leaderboard */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="size-5 text-secondary" />
            <h3 className="font-bold">Top learners this week</h3>
          </div>
          <div className="space-y-2">
            {leaderboard.map((p) => {
              const isYou = p.name === "You";
              return (
                <div
                  key={p.rank}
                  className={`p-4 rounded-2xl flex items-center gap-4 ${
                    isYou ? "bg-primary/10 border border-primary/30 shadow-glow" : "bg-muted/40"
                  }`}
                >
                  <div
                    className={`size-10 rounded-xl grid place-items-center font-bold text-sm ${
                      p.rank === 1
                        ? "bg-secondary/20 text-secondary"
                        : p.rank === 2
                        ? "bg-primary/20 text-primary"
                        : p.rank === 3
                        ? "bg-accent/20 text-accent"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    #{p.rank}
                  </div>
                  <div className="size-9 rounded-full bg-[var(--gradient-brand)] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm">{p.name} {isYou && <span className="text-primary text-xs">(you)</span>}</div>
                    <div className="text-xs text-muted-foreground inline-flex items-center gap-1">
                      <Flame className="size-3 text-destructive" /> {p.streak}-day streak
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-primary">{p.xp.toLocaleString()}</div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest">XP</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily challenges & badges */}
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="font-bold mb-4 text-sm uppercase tracking-widest text-muted-foreground">Daily challenges</h3>
            <div className="space-y-3">
              {[
                { t: "Complete 1 quiz", xp: 50, done: true },
                { t: "Review 10 flashcards", xp: 80, done: false },
                { t: "Ask Aria 3 questions", xp: 40, done: false },
              ].map((c, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/40">
                  <div className="flex items-center gap-3">
                    <div className={`size-5 rounded-md grid place-items-center ${c.done ? "bg-accent text-background" : "border border-border"}`}>
                      {c.done && <span className="text-[10px]">✓</span>}
                    </div>
                    <span className={`text-sm ${c.done ? "line-through text-muted-foreground" : ""}`}>{c.t}</span>
                  </div>
                  <span className="text-xs font-mono text-accent">+{c.xp} XP</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h3 className="font-bold mb-4 text-sm uppercase tracking-widest text-muted-foreground">Badges</h3>
            <div className="grid grid-cols-3 gap-3">
              {badges.map((b) => (
                <div
                  key={b.name}
                  className={`aspect-square rounded-2xl p-3 flex flex-col items-center justify-center text-center ${
                    b.earned ? "bg-[var(--gradient-brand)] text-background" : "bg-muted/40 text-muted-foreground opacity-60"
                  }`}
                  title={b.desc}
                >
                  {b.earned ? <Trophy className="size-5 mb-1" /> : <Lock className="size-4 mb-1" />}
                  <div className="text-[10px] font-bold leading-tight">{b.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
