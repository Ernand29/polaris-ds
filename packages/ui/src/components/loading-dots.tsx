import { cn } from "../lib/utils";

/** Three-dot typing indicator for short background work (Sidekick replies, imports). */
export function LoadingDots({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <span role="status" aria-label={label} className={cn("inline-flex items-center gap-1 text-content-tertiary", className)}>
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 animate-pulse rounded-full bg-current" style={{ animationDelay: `${i * 140}ms` }} />
      ))}
    </span>
  );
}
