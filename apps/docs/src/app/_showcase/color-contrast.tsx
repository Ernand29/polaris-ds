"use client";
import * as React from "react";
import { roleHex } from "@polaris-ds/ui/lib/design-tokens.generated";

type RGBA = { r: number; g: number; b: number; a: number };

function parseHex(hex: string): RGBA | null {
  let h = hex.trim().replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length === 6) h += "ff";
  if (h.length !== 8) return null;
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
    a: parseInt(h.slice(6, 8), 16) / 255,
  };
}
function over(fg: RGBA, bg: RGBA): RGBA {
  const a = fg.a + bg.a * (1 - fg.a);
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  return {
    r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
    g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
    b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
    a,
  };
}
function luminance(c: RGBA) {
  const f = (v: number) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}
function ratio(fg: RGBA, bg: RGBA) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

const SENTENCE = "Order #1003 has been paid and is ready to fulfill.";

const surfaces = [
  { key: "surface-page", cls: "bg-surface-page" },
  { key: "surface-card", cls: "bg-surface-card" },
  { key: "surface-subtle", cls: "bg-surface-subtle" },
  { key: "surface-sunken", cls: "bg-surface-sunken" },
  { key: "surface-selected", cls: "bg-surface-selected" },
] as const;
const texts = [
  { key: "content-primary", cls: "text-content-primary" },
  { key: "content-secondary", cls: "text-content-secondary" },
  { key: "content-tertiary", cls: "text-content-tertiary" },
  { key: "content-disabled", cls: "text-content-disabled" },
  { key: "content-link", cls: "text-content-link" },
] as const;
const inversePairs = [
  { surface: "surface-inverse", bg: "bg-surface-inverse", text: "content-inverse", fg: "text-content-inverse" },
  { surface: "surface-inverse", bg: "bg-surface-inverse", text: "content-inverse-secondary", fg: "text-content-inverse-secondary" },
  { surface: "accent", bg: "bg-accent", text: "content-on-accent", fg: "text-content-on-accent" },
  { surface: "highlight", bg: "bg-highlight", text: "content-on-accent", fg: "text-content-on-accent" },
] as const;
const statusPairs = [
  { surface: "fill-critical", bg: "bg-fill-critical", text: "content-critical", fg: "text-content-critical" },
  { surface: "fill-critical", bg: "bg-fill-critical", text: "content-critical-secondary", fg: "text-content-critical-secondary" },
  { surface: "fill-success", bg: "bg-fill-success", text: "content-success", fg: "text-content-success" },
  { surface: "fill-success", bg: "bg-fill-success", text: "content-success-secondary", fg: "text-content-success-secondary" },
  { surface: "fill-warning", bg: "bg-fill-warning", text: "content-warning", fg: "text-content-warning" },
  { surface: "fill-warning", bg: "bg-fill-warning", text: "content-warning-secondary", fg: "text-content-warning-secondary" },
  { surface: "fill-info", bg: "bg-fill-info", text: "content-info", fg: "text-content-info" },
  { surface: "fill-info", bg: "bg-fill-info", text: "content-info-secondary", fg: "text-content-info-secondary" },
  { surface: "fill-caution", bg: "bg-fill-caution", text: "content-caution", fg: "text-content-caution" },
  { surface: "fill-caution", bg: "bg-fill-caution", text: "content-caution-secondary", fg: "text-content-caution-secondary" },
  { surface: "surface-ai", bg: "bg-surface-ai", text: "content-ai", fg: "text-content-ai" },
] as const;

function subscribe(cb: () => void) {
  window.addEventListener("polaris-theme-change", cb);
  return () => window.removeEventListener("polaris-theme-change", cb);
}
const getDark = () => document.documentElement.classList.contains("dark");

function useDarkMode() {
  return React.useSyncExternalStore(subscribe, getDark, () => false);
}

function ratioFor(textRole: string, surfaceRole: string, dark: boolean) {
  const t = parseHex(roleHex[textRole]?.[dark ? "dark" : "light"] ?? "#000");
  const s = parseHex(roleHex[surfaceRole]?.[dark ? "dark" : "light"] ?? "#fff");
  const page = parseHex(roleHex["surface-page"]?.[dark ? "dark" : "light"] ?? (dark ? "#1a1a1a" : "#ffffff"))!;
  if (!t || !s) return null;
  const bgSolid = over(s, page);
  const fgSolid = over(t, bgSolid);
  return ratio(fgSolid, bgSolid);
}

function Row({ textRole, surfaceRole, bgCls, fgCls, dark }: { textRole: string; surfaceRole: string; bgCls: string; fgCls: string; dark: boolean }) {
  const r = ratioFor(textRole, surfaceRole, dark);
  const fails = r !== null && r < 4.5;
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] text-content-tertiary">{textRole} on {surfaceRole}</span>
      <div className={`flex min-h-10 items-center justify-between gap-3 rounded-md px-3 py-2 ${bgCls}`}>
        <span className={`text-body-md ${fgCls}`}>{SENTENCE}</span>
        <span className={`shrink-0 rounded-[6px] border px-1.5 py-0.5 font-mono text-[11px] ${fails ? "border-border-critical-secondary text-content-critical-secondary" : "border-border-secondary text-content-tertiary"}`}>
          {fails ? "✕ " : ""}{r ? r.toFixed(2) : "—"}:1
        </span>
      </div>
    </div>
  );
}

/**
 * Geist-style "color in use": every text role as a sentence on the surfaces it sits on, with
 * measured WCAG contrast for the active theme. ✕ marks anything under 4.5:1.
 */
export function ColorContrast() {
  const dark = useDarkMode();
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h3 className="text-heading-lg text-content-primary">Color in use</h3>
        <p className="max-w-2xl text-body-md text-content-secondary">
          Each text role as a sentence on every surface it sits on, with the measured contrast in the active theme ({dark ? "dark" : "light"}). ✕ marks anything under 4.5:1 (WCAG AA body text — content-disabled is intentionally low and stays low-contrast by design).
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <span className="font-mono text-mono-sm text-content-tertiary">Neutral text on surfaces</span>
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {surfaces.flatMap((s) => texts.map((t) => <Row key={`${t.key}-${s.key}`} textRole={t.key} surfaceRole={s.key} bgCls={s.cls} fgCls={t.cls} dark={dark} />))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <span className="font-mono text-mono-sm text-content-tertiary">Inverse text & on-accent</span>
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {inversePairs.map((p) => <Row key={`${p.text}-${p.surface}`} textRole={p.text} surfaceRole={p.surface} bgCls={p.bg} fgCls={p.fg} dark={dark} />)}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <span className="font-mono text-mono-sm text-content-tertiary">Status text on status fills</span>
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {statusPairs.map((p) => <Row key={`${p.text}-${p.surface}`} textRole={p.text} surfaceRole={p.surface} bgCls={p.bg} fgCls={p.fg} dark={dark} />)}
        </div>
      </div>
    </div>
  );
}
