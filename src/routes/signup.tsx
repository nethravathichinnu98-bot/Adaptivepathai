import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create account — AdaptiveLearn" },
      { name: "description", content: "Set up your personalized learning profile." },
    ],
  }),
  component: Signup,
});

const interests = ["Math", "Physics", "Chemistry", "Biology", "CS", "History", "Literature", "Languages"];
const goals = ["Exam prep", "Daily learning", "Skill mastery", "Curiosity"];

function Signup() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [grade, setGrade] = useState("11");
  const [picked, setPicked] = useState<string[]>(["Math", "Physics"]);
  const [goal, setGoal] = useState("Exam prep");

  function toggle(i: string) {
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-8">
        <div className="flex items-center justify-between mb-8">
          <Logo />
          <div className="text-xs font-mono text-muted-foreground">STEP {step} / 3</div>
        </div>

        <div className="h-1 w-full bg-muted rounded-full overflow-hidden mb-8">
          <div className="h-full bg-primary transition-all" style={{ width: `${(step / 3) * 100}%` }} />
        </div>

        {step === 1 && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-2">Create your profile</h1>
            <p className="text-muted-foreground text-sm mb-6">We'll personalize from day one.</p>
            <div className="space-y-4">
              <input placeholder="Full name" className="w-full px-4 py-3 bg-muted rounded-xl outline-none focus:ring-2 focus:ring-primary/50" />
              <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-muted rounded-xl outline-none focus:ring-2 focus:ring-primary/50" />
              <input type="password" placeholder="Password" className="w-full px-4 py-3 bg-muted rounded-xl outline-none focus:ring-2 focus:ring-primary/50" />
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Grade / Class</label>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  {["8", "9", "10", "11", "12"].map((g) => (
                    <button
                      key={g}
                      onClick={() => setGrade(g)}
                      className={`py-2 rounded-lg text-sm font-semibold transition-colors ${
                        grade === g ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/70"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={() => setStep(2)} className="w-full mt-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow">
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-2">What interests you?</h1>
            <p className="text-muted-foreground text-sm mb-6">Pick at least 2 — we'll seed your library.</p>
            <div className="flex flex-wrap gap-2">
              {interests.map((i) => (
                <button
                  key={i}
                  onClick={() => toggle(i)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    picked.includes(i)
                      ? "bg-primary/15 text-primary border-primary/40"
                      : "bg-muted border-transparent hover:bg-muted/70"
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep(1)} className="flex-1 py-3 glass-panel rounded-xl font-semibold">Back</button>
              <button onClick={() => setStep(3)} className="flex-1 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow">Continue</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold mb-2">What's your goal?</h1>
            <p className="text-muted-foreground text-sm mb-6">Aria will tune your path accordingly.</p>
            <div className="space-y-2">
              {goals.map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`w-full p-4 rounded-xl text-left transition-colors border ${
                    goal === g ? "border-primary bg-primary/10" : "border-transparent bg-muted hover:bg-muted/70"
                  }`}
                >
                  <div className="font-semibold">{g}</div>
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep(2)} className="flex-1 py-3 glass-panel rounded-xl font-semibold">Back</button>
              <button
                onClick={() => nav({ to: "/dashboard" })}
                className="flex-1 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-glow"
              >
                Launch dashboard
              </button>
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center mt-6">
          Already have an account? <Link to="/login" className="text-primary font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
