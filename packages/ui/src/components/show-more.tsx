"use client";
import * as React from "react";
import { cn } from "../lib/utils";

/** Clamps long copy to N characters with an inline expand toggle. */
export function ShowMore({ text, limit = 90, className }: { text: string; limit?: number; className?: string }) {
  const [open, setOpen] = React.useState(false);
  const long = text.length > limit;
  return (
    <p className={cn("text-body-md text-content-secondary", className)}>
      {open || !long ? text : `${text.slice(0, limit).trimEnd()}… `}
      {long ? (
        <button type="button" onClick={() => setOpen((v) => !v)} className="cursor-pointer text-content-link hover:underline">
          {open ? "Show less" : "Show more"}
        </button>
      ) : null}
    </p>
  );
}
