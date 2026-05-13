import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="size-8 rounded-lg bg-[var(--gradient-brand)] shadow-glow" />
      <span className="font-bold text-lg tracking-tight">AdaptiveLearn</span>
    </Link>
  );
}
