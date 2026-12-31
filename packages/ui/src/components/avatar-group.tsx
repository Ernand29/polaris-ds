import * as React from "react";
import { Avatar } from "./avatar";
import { cn } from "../lib/utils";

/** Overlapping avatars with a +N overflow chip (staff, collaborators). */
export function AvatarGroup({
  people,
  max = 3,
  className,
}: {
  people: { name: string; initials?: string }[];
  max?: number;
  className?: string;
}) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div className={cn("flex items-center", className)}>
      {shown.map((p, i) => (
        <span key={p.name} className={cn("rounded-full ring-2 ring-surface-card", i > 0 && "-ml-1.5")}>
          <Avatar name={p.name} initials={p.initials} size="sm" />
        </span>
      ))}
      {rest > 0 ? (
        <span className="-ml-1.5 inline-flex size-6 items-center justify-center rounded-full bg-fill text-[10px] font-semibold text-content-secondary ring-2 ring-surface-card">
          +{rest}
        </span>
      ) : null}
    </div>
  );
}
