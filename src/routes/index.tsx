import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Brain, Sparkles, Trophy, Target, BarChart3, MessageSquare,
  ArrowRight, Star, Zap, Users, BookOpen, Award,
} from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AdaptiveLearn — AI-Powered Personalized Education" },
      { name: "description", content: "An adaptive learning engine that evolves with every student. Personalized paths, AI tutor, smart quizzes, and gamified progress." },
      { property: "og:title", content: "AdaptiveLearn — AI that adapts to how you learn" },
      { property: "og:description", content: "Personalized lessons, smart quizzes, and an AI tutor for every student." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#stats" className="hover:text-foreground transition-colors">Why us</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Students</a>
            <Link to="/login" className="hover:text-foreground transition-colors">Sign in</Link>
            <Link to="/dashboard" className="px-4 py-2 bg-foreground text-background rounded-full font-semibold hover:opacity-90 transition-opacity">
              Launch
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative px-6 pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-glow)" }} />
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              ADAPTIVE ENGINE v4.0 LIVE
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-8 text-balance">
              Education that <span className="gradient-text">evolves</span> with you.
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mb-10 leading-relaxed">
              The first learning engine that analyzes your cognitive patterns to build a unique curriculum for every student.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-7 py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow hover:scale-[1.02] transition-transform"
              >
                Start Learning Free <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/dashboard"
                className="px-7 py-4 glass-panel rounded-xl font-bold hover:bg-muted transition-colors"
              >
                See live demo
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: "150ms" }}>
            <div className="absolute -inset-16 bg-secondary/15 blur-[100px] rounded-full" />
            <div className="relative glass-panel rounded-3xl p-8 aspect-square flex flex-col justify-center overflow-hidden">
              <div className="text-xs font-mono text-primary mb-2">GENERATING PATH…</div>
              <div className="h-1 w-full bg-muted rounded-full mb-8 overflow-hidden">
                <div className="h-full bg-primary w-2/3" />
              </div>
              <div className="space-y-3">
                {[
                  { t: "Advanced Calculus", v: "+12% Mastery", c: "text-accent" },
                  { t: "Quantum Mechanics", v: "Upgrading Difficulty", c: "text-secondary", indent: true },
                  { t: "Linear Algebra", v: "Completed", c: "text-primary" },
                  { t: "Organic Chemistry", v: "Needs Review", c: "text-destructive", indent: true },
                ].map((row, i) => (
                  <div
                    key={i}
                    className={`p-3 glass-panel rounded-lg flex items-center justify-between ${row.indent ? "translate-x-4" : ""}`}
                  >
                    <span className="text-sm">{row.t}</span>
                    <span className={`font-mono text-xs ${row.c}`}>{row.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" className="px-6 py-20 border-y border-border bg-card/30">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: "2.4M+", l: "Lessons completed" },
            { v: "94%", l: "Avg. retention boost" },
            { v: "120k", l: "Active learners" },
            { v: "37%", l: "Faster mastery" },
          ].map((s, i) => (
            <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="text-4xl md:text-5xl font-extrabold gradient-text">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-6 py-28">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Capabilities</div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Built for the way <span className="gradient-text">your brain</span> actually learns.
            </h2>
            <p className="text-muted-foreground text-lg">
              Six intelligent systems working together to make every minute of study count.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Target, title: "Adaptive Engine", desc: "Difficulty auto-tunes from quiz performance, weak topics, and learning velocity." },
              { icon: MessageSquare, title: "AI Tutor — Aria", desc: "Step-by-step explanations in beginner, intermediate, or advanced mode. Voice supported." },
              { icon: Brain, title: "Smart Quizzes", desc: "AI-generated assessments with adaptive next-question logic and instant explanations." },
              { icon: BookOpen, title: "Spaced Revision", desc: "Flashcards and daily missions surface exactly what you're about to forget." },
              { icon: Trophy, title: "Gamified Growth", desc: "XP, badges, daily challenges, leaderboards — momentum that compounds." },
              { icon: BarChart3, title: "Deep Analytics", desc: "Mastery heatmaps, skill progression, and AI-generated improvement plans." },
            ].map((f, i) => (
              <div
                key={i}
                className="glass-panel rounded-2xl p-6 hover:border-primary/30 transition-colors animate-fade-in"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="size-11 rounded-xl bg-primary/15 grid place-items-center mb-5">
                  <f.icon className="size-5 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="px-6 py-28 bg-card/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight mb-16 text-center">
            Students who <span className="gradient-text">leveled up</span>.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Mira Chen", role: "Grade 11 · Physics", q: "I went from a C in Calculus to top of my class in three months. Aria explains things until they actually click.", boost: "+38% grade" },
              { name: "Tomás Silva", role: "Pre-med", q: "The adaptive quizzes catch what I don't know before I even realize it. It's spooky in the best way.", boost: "+27% retention" },
              { name: "Priya Patel", role: "JEE prep", q: "The daily missions kept me consistent. 90 days straight, and my mock scores doubled.", boost: "90-day streak" },
            ].map((t, i) => (
              <div key={i} className="glass-panel rounded-2xl p-6 flex flex-col">
                <div className="flex items-center gap-1 mb-4 text-accent">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}
                </div>
                <p className="text-sm leading-relaxed mb-6 flex-1">"{t.q}"</p>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                  <div className="text-xs font-mono font-bold text-accent">{t.boost}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS / CTA */}
      <section className="px-6 py-28">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-bold mb-6">
            <Award className="size-3" /> JOIN 120,000 LEARNERS
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-balance">
            Your personal learning engine is <span className="gradient-text">ready</span>.
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Set a goal, take a 2-minute placement, and Aria will draft your first adaptive path.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/signup" className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow inline-flex items-center gap-2">
              <Zap className="size-4" /> Get started free
            </Link>
            <Link to="/dashboard" className="px-8 py-4 glass-panel rounded-xl font-bold inline-flex items-center gap-2">
              <Users className="size-4" /> Open demo
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-12 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo />
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Ethics</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
          <div className="text-xs font-mono uppercase tracking-tighter text-muted-foreground">
            <Sparkles className="inline size-3 mr-1" /> Built for the curious mind
          </div>
        </div>
      </footer>
    </div>
  );
}
