import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Brain,
  MessageSquare,
  RefreshCw,
  Trophy,
  ShieldCheck,
  Settings,
} from "lucide-react";
import { Logo } from "./Logo";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Smart Quiz", url: "/quiz", icon: Brain },
  { title: "AI Tutor", url: "/tutor", icon: MessageSquare },
  { title: "Revision", url: "/revision", icon: RefreshCw },
  { title: "Leaderboard", url: "/leaderboard", icon: Trophy },
  { title: "Teacher View", url: "/admin", icon: ShieldCheck },
];

export function AppSidebar() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-border bg-sidebar/60 backdrop-blur-xl sticky top-0 h-screen p-4">
      <div className="px-2 py-3">
        <Logo />
      </div>
      <nav className="mt-6 flex-1 space-y-1">
        {items.map((item) => {
          const active = path === item.url;
          return (
            <Link
              key={item.url}
              to={item.url}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? "bg-primary/15 text-primary border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <item.icon className="size-4" />
              {item.title}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border pt-4 mt-4">
        <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted">
          <Settings className="size-4" /> Settings
        </Link>
        <div className="mt-3 px-3 py-3 rounded-xl bg-muted/60 flex items-center gap-3">
          <div className="size-9 rounded-full bg-[var(--gradient-brand)]" />
          <div className="text-xs">
            <div className="font-semibold">Alex Rivera</div>
            <div className="text-muted-foreground">Level 14 · 3,760 XP</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
