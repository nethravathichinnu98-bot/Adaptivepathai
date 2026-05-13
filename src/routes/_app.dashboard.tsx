import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Flame, TrendingUp, AlertTriangle, Sparkles, ArrowRight, Clock, Target, Trophy,
} from "lucide-react";
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, PolarRadiusAxis,
} from "recharts";
import { weeklyPerf, masteryData, adaptivePath, recommendations, weakTopics } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — AdaptiveLearn" },
      { name: "description", content: "Your personalized learning dashboard." },
    ],
  }),
  component: Dashboard,
});

function StatCard({ icon: Icon, label, value, sub, accent }: any) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`size-10 rounded-xl grid place-items-center ${accent}`}>
          <Icon className="size-5" />
        </div>
        <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{label}</div>
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{sub}</div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="p-6 lg:p-10 space-y-8">
      {/* Welcome Banner */}
      <section className="relative glass-panel rounded-3xl p-8 overflow-hidden">
        <div className="absolute -top-20 -right-20 size-64 bg-secondary/20 blur-[100px] rounded-full" />
        <div className="absolute -bottom-20 -left-20 size-64 bg-primary/15 blur-[100px] rounded-full" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="text-xs font-mono text-primary uppercase tracking-widest mb-2">
              ◆ Adaptive engine online
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Welcome back, <span className="gradient-text">Alex</span>.
            </h1>
            <p className="text-muted-foreground mt-2 max-w-md">
              You're in the top 5% of learners today. Aria queued a 15-min refresher on Quantum Mechanics.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/quiz" className="px-5 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow inline-flex items-center gap-2">
              <Sparkles className="size-4" /> Start daily mission
            </Link>
            <Link to="/revision" className="px-5 py-3 glass-panel rounded-xl font-semibold">
              Review weak topics
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Flame} label="Streak" value="12 days" sub="Keep it alive — study today" accent="bg-destructive/15 text-destructive" />
        <StatCard icon={TrendingUp} label="XP this week" value="+1,240" sub="↑ 18% vs last week" accent="bg-primary/15 text-primary" />
        <StatCard icon={Target} label="Mastery avg" value="74%" sub="Across 6 active topics" accent="bg-accent/15 text-accent" />
        <StatCard icon={Trophy} label="Rank" value="#5" sub="In your cohort of 240" accent="bg-secondary/15 text-secondary" />
      </section>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly Performance */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold">Cognitive Performance</h3>
              <p className="text-xs text-muted-foreground">Last 7 days · score & focus</p>
            </div>
            <div className="text-xs font-mono px-3 py-1 rounded-md bg-muted border border-border">7D</div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyPerf}>
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.78 0.16 210)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="oklch(0.78 0.16 210)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.65 0.22 305)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.65 0.22 305)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis dataKey="day" stroke="oklch(0.68 0.02 260)" fontSize={11} axisLine={false} tickLine={false} />
                <YAxis stroke="oklch(0.68 0.02 260)" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "oklch(0.20 0.018 260)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="score" stroke="oklch(0.78 0.16 210)" strokeWidth={2} fill="url(#g1)" />
                <Area type="monotone" dataKey="focus" stroke="oklch(0.65 0.22 305)" strokeWidth={2} fill="url(#g2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Mastery Radar */}
        <div className="glass-panel rounded-3xl p-6">
          <h3 className="font-bold mb-1">Topic mastery</h3>
          <p className="text-xs text-muted-foreground mb-4">Where you stand right now</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={masteryData}>
                <PolarGrid stroke="oklch(1 0 0 / 10%)" />
                <PolarAngleAxis dataKey="topic" tick={{ fill: "oklch(0.68 0.02 260)", fontSize: 10 }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar dataKey="mastery" stroke="oklch(0.78 0.18 165)" fill="oklch(0.78 0.18 165)" fillOpacity={0.3} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Adaptive Path + Weak Topics */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold">Your adaptive path</h3>
              <p className="text-xs text-muted-foreground">Quantum Mechanics · Module 3</p>
            </div>
            <Link to="/quiz" className="text-xs font-bold text-primary inline-flex items-center gap-1">
              Continue <ArrowRight className="size-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {adaptivePath.map((node) => (
              <div
                key={node.id}
                className={`p-4 rounded-2xl flex items-center gap-4 border ${
                  node.status === "active"
                    ? "border-primary/40 bg-primary/5 glow-border"
                    : "border-border bg-muted/30"
                } ${node.status === "upcoming" ? "opacity-50" : ""}`}
              >
                <div
                  className={`size-3 rounded-full shrink-0 ${
                    node.status === "completed" ? "bg-accent" : node.status === "active" ? "bg-primary animate-pulse" : "bg-muted-foreground/40"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold">{node.title}</div>
                  {node.note && <div className="text-xs text-primary mt-0.5">{node.note}</div>}
                </div>
                {node.status !== "upcoming" && (
                  <div className="w-24">
                    <div className="text-[10px] text-muted-foreground mb-1 font-mono">{node.mastery}%</div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${node.status === "completed" ? "bg-accent" : "bg-primary"}`}
                        style={{ width: `${node.mastery}%` }}
                      />
                    </div>
                  </div>
                )}
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{node.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 border-l-4 border-l-destructive">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="size-4 text-destructive" />
              <h3 className="font-bold text-sm">Weak topics</h3>
            </div>
            <div className="space-y-2">
              {weakTopics.map((w) => (
                <div key={w.topic} className="p-3 rounded-xl bg-muted/40">
                  <div className="text-sm font-medium">{w.topic}</div>
                  <div className="text-xs text-muted-foreground mt-1">Last score: {w.lastScore}%</div>
                </div>
              ))}
            </div>
            <Link to="/revision" className="mt-4 block text-center text-xs font-bold text-primary">
              Open revision →
            </Link>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="size-4 text-secondary" />
              <h3 className="font-bold text-sm">Upcoming reminders</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span>Calculus refresher</span><span className="text-muted-foreground text-xs">in 2h</span></div>
              <div className="flex justify-between"><span>Spaced flashcards</span><span className="text-muted-foreground text-xs">tomorrow 9am</span></div>
              <div className="flex justify-between"><span>Weekly review</span><span className="text-muted-foreground text-xs">Sun</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">Recommended for you</h3>
          <span className="text-xs font-mono text-muted-foreground">AI PICKS</span>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {recommendations.map((r, i) => (
            <Link
              key={i}
              to="/quiz"
              className="glass-panel rounded-2xl p-5 hover:border-primary/40 transition-colors block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary">{r.level}</span>
                <span className="text-xs text-muted-foreground">{r.duration}</span>
              </div>
              <div className="font-semibold mb-2">{r.title}</div>
              <p className="text-xs text-muted-foreground">{r.reason}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
