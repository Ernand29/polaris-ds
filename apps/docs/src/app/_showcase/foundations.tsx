import * as React from "react";
import { Home, Inbox, Tag, Users, Search, Settings, Plus, ChevronRight, Copy, SlidersHorizontal, Store, CreditCard, Bell } from "lucide-react";
import { roleHex, typography, radii, shadows } from "@polaris-ds/ui/lib/design-tokens.generated";
import { PolarisIcon } from "@polaris-ds/ui/components/polaris-icon";
import { ShopifyLogo } from "@polaris-ds/ui/components/shopify-logo";
import { ShopifyWordmark } from "@polaris-ds/ui/components/shopify-wordmark";

const surfaces = ["surface-page","surface-card","surface-subtle","surface-sunken","surface-hover","surface-active","surface-selected","surface-inverse"];
const content = ["content-primary","content-secondary","content-tertiary","content-disabled","content-inverse","content-link","content-critical","content-success","content-warning","content-info","content-caution","content-ai"];
const fills = ["fill","fill-hover","fill-active","fill-secondary","fill-disabled","fill-critical","fill-success","fill-warning","fill-info","fill-caution","accent","accent-hover","highlight"];
const borders = ["border","border-secondary","border-tertiary","border-hover","border-disabled","border-focus","border-inverse","border-info","border-critical-secondary","border-ai-secondary"];
const lucideIcons = [Home, Inbox, Tag, Users, Search, Settings, Plus, ChevronRight, Copy, SlidersHorizontal, Store, CreditCard, Bell];

function Swatch({ role }: { role: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[10px] border border-border bg-surface-card">
      <div className="h-12 w-full" style={{ backgroundColor: `var(--ds-${role})` }} />
      <div className="flex flex-col px-2.5 py-1.5">
        <span className="text-body-sm font-semibold">{role}</span>
        <span className="font-mono text-[11px] leading-4 text-content-tertiary">{roleHex[role]?.light ?? role} · dark {roleHex[role]?.dark ?? "—"}</span>
      </div>
    </div>
  );
}

function Block({ id, eyebrow, title, note, children }: { id: string; eyebrow: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-16 flex-col gap-6 border-t border-border-secondary px-6 py-12 md:px-10">
      <header className="flex max-w-2xl flex-col gap-1.5">
        <span className="font-mono text-mono-sm text-content-tertiary">{eyebrow}</span>
        <h2 className="text-display-sm text-content-primary">{title}</h2>
        {note ? <p className="text-body-md text-content-secondary">{note}</p> : null}
      </header>
      {children}
    </section>
  );
}

export function Foundations() {
  return (
    <>
      <Block id="color" eyebrow="Foundations" title="Color" note="106 semantic roles generated from packages/ui/DESIGN.md. Each tile shows the light value and its dark twin; components read only the roles.">
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Surfaces & fills</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">{surfaces.concat(fills).map((r) => <Swatch key={r} role={r} />)}</div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Content & borders</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">{content.concat(borders).map((r) => <Swatch key={r} role={r} />)}</div>
        </div>
      </Block>

      <Block id="typography" eyebrow="Foundations" title="Typography" note="Inter stack, base 13/20. Display sizes tighten to −0.02em; body-medium uses −0.01em. Utilities: text-<preset>.">
        <div className="flex max-w-4xl flex-col">
          {Object.entries(typography).map(([name, t]) => (
            <div key={name} className="flex items-baseline gap-4 border-b border-border-secondary py-2">
              <div className="flex w-40 shrink-0 flex-col">
                <span className="text-body-sm font-semibold">{name}</span>
                <span className="font-mono text-[11px] text-content-tertiary">{t.fontSize} / {t.lineHeight} · {t.fontWeight}{t.letterSpacing ? ` · ${t.letterSpacing}` : ""}</span>
              </div>
              <span className={`text-${name} truncate text-content-primary`}>{name.startsWith("mono") ? "akhm2z-0k.myshopify.com" : name.startsWith("display") ? "Welcome to Shopify" : name.startsWith("heading") ? "Business details" : name.startsWith("button") ? "Add product" : "A title, a price, and a photo is enough."}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block id="shape-depth" eyebrow="Foundations" title="Shape & depth" note="Radii 4 → 24 px plus the pill; Polaris elevation from shadow-100 to shadow-600 and semantic shadows.">
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Radius</h3>
          <div className="flex flex-wrap gap-3">
            {Object.entries(radii).map(([k, v]) => (
              <div key={k} className="flex flex-col items-center gap-1">
                <div className="size-16 border border-border bg-fill" style={{ borderRadius: k === "pill" ? "9999px" : v }} />
                <span className="font-mono text-[11px] text-content-tertiary">{k} · {v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Elevation</h3>
          <div className="flex flex-wrap gap-3">
            {Object.keys(shadows).slice(0, 11).map((k) => (
              <div key={k} className={`flex h-16 w-36 items-center justify-center rounded-lg bg-surface-card shadow-${k} text-body-sm text-content-secondary`}>{k}</div>
            ))}
          </div>
        </div>
      </Block>

      <Block id="motion" eyebrow="Foundations" title="Motion" note="Durations 100–350 ms and one shared easing vocabulary; everything is interruptible and prefers-reduced-motion zeroes durations.">
        <div className="flex flex-wrap gap-2">
          {["fast", "base", "moderate", "slow", "slower", "feedback"].map((m) => (
            <span key={m} className="rounded-pill bg-fill px-2.5 py-1 font-mono text-mono-sm text-content-secondary">--motion-{m}</span>
          ))}
          {["standard", "entrance", "exit", "emphasized"].map((e) => (
            <span key={e} className="rounded-pill bg-fill px-2.5 py-1 font-mono text-mono-sm text-content-secondary">--ease-{e}</span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-body-md text-content-secondary">
          <span className="rounded-pill bg-accent px-3.5 py-1.5 text-button-md text-content-on-accent transition-transform duration-fast hover:scale-[1.03]">Hover me</span>
          <span>Hover for the 100 ms press/hover recipe; popups use the 200 ms emphasized entrance.</span>
        </div>
      </Block>

      <Block id="icons" eyebrow="Foundations" title="Icons" note="UI icons come from lucide-react at 14 / 16 / 20 px with currentColor. The Shopify bag glyph is PolarisIcon; the lockup and wordmark are separate components.">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3 rounded-lg bg-nav-surface px-4 py-3"><PolarisIcon size={28} label="Shopify" /><span className="text-label-md text-white">PolarisIcon</span></div>
          <div className="flex items-center gap-3 rounded-lg border border-border-secondary px-4 py-3"><ShopifyLogo /><span className="font-mono text-mono-sm text-content-tertiary">ShopifyLogo</span></div>
          <div className="flex items-center gap-3 rounded-lg border border-border-secondary px-4 py-3"><ShopifyWordmark className="text-heading-lg" /><span className="font-mono text-mono-sm text-content-tertiary">ShopifyWordmark</span></div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-icon">
          {lucideIcons.map((Icon, i) => (
            <span key={i} className="grid size-10 place-items-center rounded-md border border-border-secondary bg-surface-card"><Icon className="size-4" /></span>
          ))}
        </div>
      </Block>
    </>
  );
}
