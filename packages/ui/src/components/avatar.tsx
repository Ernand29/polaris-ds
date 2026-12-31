import * as React from "react";
import { cn } from "../lib/utils";

const seeds = ["bg-avatar-seed-1", "bg-avatar-seed-2", "bg-avatar-seed-3", "bg-avatar-seed-4", "bg-avatar-seed-5", "bg-avatar-seed-6"];

/** Merchant, staff and customer initials on a seeded fill. */
export function Avatar({
  name,
  initials,
  size = "md",
  className,
}: {
  name: string;
  initials?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const text = initials ?? name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const seed = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % seeds.length;
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold text-white",
        size === "sm" ? "size-6 text-[10px]" : size === "lg" ? "size-10 text-body-md" : "size-7 text-body-sm",
        seeds[seed],
        className,
      )}
    >
      {text}
    </span>
  );
}
