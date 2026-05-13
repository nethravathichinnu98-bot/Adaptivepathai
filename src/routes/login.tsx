import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Mail, Lock } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — AdaptiveLearn" },
      { name: "description", content: "Sign in to your AdaptiveLearn account." },
    ],
  }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative overflow-hidden border-r border-border">
        <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />
        <div className="relative h-full flex flex-col justify-between p-12">
          <Logo />
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight mb-4 text-balance">
              Welcome back to your <span className="gradient-text">adaptive path</span>.
            </h2>
            <p className="text-muted-foreground max-w-md">
              Aria has 3 new lessons queued based on yesterday's performance.
            </p>
          </div>
          <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
            ◆ ADAPTIVE ENGINE v4.0
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8"><Logo /></div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Sign in</h1>
          <p className="text-muted-foreground text-sm mb-8">Continue your learning journey.</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setTimeout(() => nav({ to: "/dashboard" }), 600);
            }}
            className="space-y-4"
          >
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="email"
                required
                placeholder="you@school.edu"
                className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="password"
                required
                placeholder="Password"
                className="w-full pl-10 pr-4 py-3 bg-muted rounded-xl outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" /> OR <div className="h-px flex-1 bg-border" />
          </div>

          <button
            onClick={() => nav({ to: "/dashboard" })}
            className="w-full py-3 glass-panel rounded-xl font-semibold hover:bg-muted"
          >
            Continue with Google
          </button>

          <p className="text-sm text-muted-foreground mt-8 text-center">
            New here?{" "}
            <Link to="/signup" className="text-primary font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
