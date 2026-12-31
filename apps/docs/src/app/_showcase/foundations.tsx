import * as React from "react";
import { roleHex, typography, radii } from "@polaris-ds/ui/lib/design-tokens.generated";

const surfaces = ["surface-page","surface-card","surface-subtle","surface-sunken","surface-hover","surface-active","surface-selected","surface-inverse"];
const content = ["content-primary","content-secondary","content-tertiary","content-disabled","content-inverse","content-link","content-critical","content-success","content-warning","content-info","content-caution","content-ai"];
const fills = ["fill","fill-hover","fill-active","fill-secondary","fill-disabled","fill-critical","fill-success","fill-warning","fill-info","fill-caution","accent","accent-hover","highlight"];
const borders = ["border","border-secondary","border-tertiary","border-hover","border-disabled","border-focus","border-inverse","border-info","border-critical-secondary","border-ai-secondary"];

function Swatch({ role }: { role: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[10px] border border-border bg-surface-card">
      <div className="h-12 w-full" style={{ backgroundColor: `var(--ds-${role})` }} />
      <div className="flex flex-col px-2.5 py-1.5">
        <span className="text-body-sm font-semibold">{role}</span>
        <span className="font-mono text-[11px] leading-4 text-content-tertiary">{roleHex[role]?.light ?? role}</span>
      </div>
    </div>
  );
}

export function Foundations() {
  return (
    <section id="foundations" className="flex flex-col gap-8 border-t border-border-secondary px-6 py-12 md:px-10">
      <header className="flex max-w-2xl flex-col gap-1.5">
        <span className="font-mono text-mono-sm text-content-tertiary">Foundations</span>
        <h2 className="text-display-sm text-content-primary">Tokens from DESIGN.md</h2>
        <p className="text-body-md text-content-secondary">Colours, type presets, radii and shadows are generated from <code className="font-mono">packages/ui/DESIGN.md</code>. Components read only the semantic roles.</p>
      </header>

      <div className="flex flex-col gap-3">
        <h3 className="text-heading-lg">Surfaces & fills</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">{surfaces.concat(fills).map((r) => <Swatch key={r} role={r} />)}</div>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-heading-lg">Content & borders</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">{content.concat(borders).map((r) => <Swatch key={r} role={r} />)}</div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h3 className="text-heading-lg">Typography</h3>
          {Object.entries(typography).map(([name, t]) => (
            <div key={name} className="flex items-baseline gap-4 border-b border-border-secondary pb-2">
              <div className="flex w-36 shrink-0 flex-col">
                <span className="text-body-sm font-semibold">{name}</span>
                <span className="font-mono text-[11px] text-content-tertiary">{t.fontSize} / {t.lineHeight} · {t.fontWeight}{t.letterSpacing ? ` · ${t.letterSpacing}` : ""}</span>
              </div>
              <span className={`text-${name} truncate text-content-primary`}>{name.startsWith("mono") ? "akhm2z-0k.myshopify.com" : name.startsWith("display") ? "Welcome to Shopify" : name.startsWith("heading") ? "Business details" : name.startsWith("button") ? "Add product" : "A title, a price, and a photo is enough."}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-heading-lg">Radius</h3>
            <div className="flex flex-wrap gap-2">
              {Object.entries(radii).map(([k, v]) => (
                <div key={k} className="flex flex-col items-center gap-1">
                  <div className={`size-14 border border-border bg-fill`} style={{ borderRadius: k === "pill" ? "9999px" : v }} />
                  <span className="font-mono text-[11px] text-content-tertiary">{k} · {v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-heading-lg">Elevation</h3>
            <div className="flex flex-wrap gap-3">
              {["100", "200", "300", "600", "container", "input", "input-focus", "popover", "dialog", "toast", "save-bar"].map((k) => (
                <div key={k} className={`flex h-16 w-36 items-center justify-center rounded-lg bg-surface-card shadow-${k} text-body-sm text-content-secondary`}>{k}</div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-heading-lg">Motion</h3>
            <p className="text-body-md text-content-secondary">Durations 100–350 ms, eased with <code className="font-mono">--motion-ease-emphasized</code>. Reduced motion zeroes every duration in <code className="font-mono">theme.generated.css</code>.</p>
            <div className="flex gap-2">
              {["fast", "base", "moderate", "slow", "slower"].map((m) => (
                <span key={m} className="rounded-pill bg-fill px-2.5 py-1 font-mono text-mono-sm text-content-secondary">--motion-{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
