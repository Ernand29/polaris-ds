import * as React from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "../lib/utils";

/** Product media thumbnail for index tables, line items and resource lists. */
export function Thumbnail({
  src,
  alt,
  size = "md",
  className,
}: {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const box = size === "sm" ? "size-8" : size === "lg" ? "size-14" : "size-10";
  return (
    <span className={cn("inline-grid shrink-0 place-items-center overflow-hidden rounded-md bg-surface-subtle text-icon-secondary", box, className)}>
      {src ? <img src={src} alt={alt} className="size-full object-cover" /> : <ImageIcon aria-label={alt} className="size-4" />}
    </span>
  );
}
