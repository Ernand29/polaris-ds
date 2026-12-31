"use client";
import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "../lib/utils";

function subscribe(cb: () => void) {
  window.addEventListener("polaris-theme-change", cb);
  return () => window.removeEventListener("polaris-theme-change", cb);
}
function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

/** Light/dark toggle persisted to localStorage under `polaris-theme`. */
export function ThemeSwitcher({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const dark = React.useSyncExternalStore(subscribe, getSnapshot, () => false);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("polaris-theme", next ? "dark" : "light");
    } catch {
      /* storage disabled */
    }
    window.dispatchEvent(new Event("polaris-theme-change"));
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-pill bg-surface-card text-icon shadow-bevel outline-none transition-colors hover:bg-surface-hover focus-visible:shadow-input-focus",
        size === "sm" ? "size-7" : "size-8",
        className,
      )}
    >
      {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </button>
  );
}
