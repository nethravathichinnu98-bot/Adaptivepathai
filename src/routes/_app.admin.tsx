import { createFileRoute } from "@tanstack/react-router";
import { adminStudents, masteryData } from "@/lib/mock-data";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Users, TrendingDown, Brain, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/_app/admin")({
  head: () => ({
    meta: [
      { title: "Teacher Dashboard — AdaptiveLearn" },
      { name: "description", content: "Class analytics and AI-generated improvement suggestions." },
    ],
  }),
  component: Admin,
});

function Admin() {
  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div>
        <div className="text-xs font-mono text-primary uppercase tracking-widest">Teacher view</div>
        <h1 className="text-3xl font-bold tracking-tight">Class · Physics 11-A</h1>
        <p className="text-muted-foreground text-sm mt-1">28 students · last updated 2 min ago</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { i: Users, l: "Active today", v: "24 / 28", c: "text-primary bg-primary/15" },
          { i: TrendingDown, l: "Avg engagement", v: "79%", c: "text-accent bg-accent/15" },
          { i: Brain, l: "Class mastery", v: "71%", c: "text-secondary bg-secondary/15" },
          { i: AlertTriangle, l: "At-risk students", v: "3", c: "text-destructive bg-destructive/15" },
        ].map((s, i) => (
          <div key={i} className="glass-panel rounded-2xl p-5">
            <div className={`size-10 rounded-xl grid place-items-center mb-3 ${s.c}`}>
              <s.i className="size-5" />
            </div>
            <div className="text-2xl font-bold">{s.v}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
          <h3 className="font-bold mb-1">Topic mastery — class average</h3>
          <p className="text-xs text-muted-foreground mb-4">Identifies where the class needs more support</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={masteryData}>
                <CartesianGrid stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis dataKey="topic" stroke="oklch(0.68 0.02 260)" fontSize={11} axisLine={false} tickLine={false} />
                <YAxis stroke="oklch(0.68 0.02 260)" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "oklch(0.20 0.018 260)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }} />
                <Bar dataKey="mastery" fill="oklch(0.78 0.16 210)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 border-l-4 border-l-secondary">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="size-4 text-secondary" />
            <h3 className="font-bold">AI improvement plan</h3>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="p-3 rounded-xl bg-muted/40">
              <div className="font-semibold">Re-teach Polymerization</div>
              <div className="text-xs text-muted-foreground mt-1">62% scored below 50%. Suggest a 15-min visual recap.</div>
            </li>
            <li className="p-3 rounded-xl bg-muted/40">
              <div className="font-semibold">Pair Kenji with Mira</div>
              <div className="text-xs text-muted-foreground mt-1">Peer mastery boost predicted: +18%.</div>
            </li>
            <li className="p-3 rounded-xl bg-muted/40">
              <div className="font-semibold">Schedule entropy quiz</div>
              <div className="text-xs text-muted-foreground mt-1">5 students lost momentum on this topic.</div>
            </li>
          </ul>
        </div>
      </div>

      {/* Students table */}
      <div className="glass-panel rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">Student performance</h3>
          <input placeholder="Search…" className="px-3 py-1.5 bg-muted rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/50" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-muted-foreground">
                <th className="text-left py-3 font-medium">Student</th>
                <th className="text-left font-medium">Grade</th>
                <th className="text-left font-medium">Engagement</th>
                <th className="text-left font-medium">Weak topic</th>
                <th className="text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {adminStudents.map((s) => (
                <tr key={s.name} className="border-t border-border">
                  <td className="py-4 flex items-center gap-3">
                    <div className="size-8 rounded-full bg-[var(--gradient-brand)]" />
                    <span className="font-medium">{s.name}</span>
                  </td>
                  <td><span className="font-mono text-xs px-2 py-1 rounded-md bg-muted">{s.grade}</span></td>
                  <td>
                    <div className="flex items-center gap-2 max-w-[140px]">
                      <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                        <div className={`h-full ${s.engagement >= 80 ? "bg-accent" : s.engagement >= 65 ? "bg-primary" : "bg-destructive"}`} style={{ width: `${s.engagement}%` }} />
                      </div>
                      <span className="text-xs font-mono">{s.engagement}%</span>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{s.weak}</td>
                  <td className="text-right">
                    <button className="text-xs font-bold text-primary hover:underline">View →</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
