import * as React from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "../lib/utils";
import { Spinner } from "./spinner";

/** Inline async status: loading, success or error with one line of copy. */
export function Feedback({
  state = "loading",
  children,
  className,
}: {
  state?: "loading" | "success" | "error";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div role="status" className={cn("inline-flex items-center gap-2 text-body-md", state === "error" ? "text-content-critical" : state === "success" ? "text-content-success" : "text-content-secondary", className)}>
      {state === "loading" ? <Spinner size={14} /> : state === "success" ? <CircleCheck aria-hidden className="size-4" /> : <CircleAlert aria-hidden className="size-4" />}
      {children}
    </div>
  );
}
