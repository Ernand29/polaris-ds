import * as React from "react";
import {
  Home, Inbox, Tag, Users, Gauge, BadgePercent, Image as ImageIcon, Globe, BarChart3, Settings, Bell, Search, Plus, Minus, X, Check,
  ChevronDown, ChevronRight, ChevronLeft, ArrowUpRight, ArrowRight, Copy, Trash2, Pencil, Eye, EyeOff, Filter, SlidersHorizontal,
  ArrowUpDown, Download, Upload, RefreshCw, Link as LinkIcon, Ellipsis, CircleCheck, CircleAlert, TriangleAlert, Info, Clock,
  History, Calendar, CreditCard, Receipt, Truck, MapPin, Store, Package, ShoppingCart, ListFilter, Code as CodeIcon, Terminal,
  Mic, AudioLines, PanelRight, PanelLeft,
} from "lucide-react";
import { roleHex, colorPrimitives, typography, radii, shadows, motion } from "@polaris-ds/ui/lib/design-tokens.generated";
import { PolarisIcon } from "@polaris-ds/ui/components/polaris-icon";
import { ShopifyLogo } from "@polaris-ds/ui/components/shopify-logo";
import { ShopifyWordmark } from "@polaris-ds/ui/components/shopify-wordmark";
import { ColorContrast } from "./color-contrast";

const lucideIcons: [string, React.ComponentType<{ className?: string }>][] = [
  ["home", Home], ["inbox", Inbox], ["tag", Tag], ["users", Users], ["gauge", Gauge], ["badge-percent", BadgePercent],
  ["image", ImageIcon], ["globe", Globe], ["bar-chart-3", BarChart3], ["settings", Settings], ["bell", Bell], ["search", Search],
  ["plus", Plus], ["minus", Minus], ["x", X], ["check", Check], ["chevron-down", ChevronDown], ["chevron-right", ChevronRight],
  ["chevron-left", ChevronLeft], ["arrow-up-right", ArrowUpRight], ["arrow-right", ArrowRight], ["copy", Copy], ["trash-2", Trash2],
  ["pencil", Pencil], ["eye", Eye], ["eye-off", EyeOff], ["filter", Filter], ["sliders-horizontal", SlidersHorizontal],
  ["arrow-up-down", ArrowUpDown], ["download", Download], ["upload", Upload], ["refresh-cw", RefreshCw], ["link", LinkIcon],
  ["ellipsis", Ellipsis], ["circle-check", CircleCheck], ["circle-alert", CircleAlert], ["triangle-alert", TriangleAlert],
  ["info", Info], ["clock", Clock], ["history", History], ["calendar", Calendar], ["credit-card", CreditCard], ["receipt", Receipt],
  ["truck", Truck], ["map-pin", MapPin], ["store", Store], ["package", Package], ["shopping-cart", ShoppingCart],
  ["list-filter", ListFilter], ["code", CodeIcon], ["terminal", Terminal], ["mic", Mic], ["audio-lines", AudioLines],
  ["panel-right", PanelRight], ["panel-left", PanelLeft],
];
const durations = Object.keys(motion).filter((k) => k.startsWith("motion-duration-"));
const eases = Object.keys(motion).filter((k) => k.startsWith("motion-ease"));
const recipes = [
  ["press", "active:scale-95", "Press: scales to .95 over 100 ms"],
  ["field-focus", "focus:shadow-input-focus", "Field: ring + glow on focus"],
  ["popup", "hover:-translate-y-0.5", "Popup: fade + 4 px rise, 200 ms"],
  ["drawer", "hover:translate-x-1", "Drawer: 16 px slide-in, 200 ms"],
  ["switch-thumb", "hover:bg-highlight", "Switch: thumb slides 100 ms"],
  ["shimmer", "bg-fill", "Skeleton: 1.6 s shimmer"],
];
const weights = [
  ["regular", "400", "font-normal"],
  ["medium", "500", "font-medium"],
  ["semibold", "600", "font-semibold"],
  ["bold", "700", "font-bold"],
];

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

function ColorTile({ name, light, dark }: { name: string; light: string; dark: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[10px] border border-border-secondary bg-surface-card">
      <div className="flex h-12 w-full">
        <div className="h-full w-1/2" style={{ backgroundColor: light }} />
        <div className="h-full w-1/2" style={{ backgroundColor: dark }} />
      </div>
      <div className="flex flex-col px-2.5 py-1.5">
        <span className="truncate text-body-sm font-semibold">{name}</span>
        <span className="truncate font-mono text-[11px] leading-4 text-content-tertiary">{light} · {dark}</span>
      </div>
    </div>
  );
}

export function Foundations() {
  const roleEntries = Object.entries(roleHex);
  const primLight = colorPrimitives.light as Record<string, string>;
  const primDark = colorPrimitives.dark as Record<string, string>;
  const statics = Object.entries(colorPrimitives.static as Record<string, string>).filter(([k]) => !/^avatar-/.test(k));
  return (
    <>
      <Block id="color" eyebrow="Foundations" title="Color" note={`${roleEntries.length} semantic roles + ${Object.keys(primLight).length} light primitives with dark twins + ${statics.length} static brand/nav colours, generated from DESIGN.md. First how the roles read in use, then the full token reference.`}>
        <ColorContrast />
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Semantic roles <span className="text-body-md font-normal text-content-tertiary">— components use only these</span></h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
            {roleEntries.map(([role, v]) => <ColorTile key={role} name={role} light={v.light} dark={v.dark} />)}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Primitives <span className="text-body-md font-normal text-content-tertiary">— scale, light and dark twins</span></h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
            {Object.keys(primLight).map((k) => <ColorTile key={k} name={k} light={primLight[k]} dark={primDark[k] ?? primLight[k]} />)}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Static <span className="text-body-md font-normal text-content-tertiary">— same in both modes</span></h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
            {statics.map(([k, v]) => <ColorTile key={k} name={k} light={v} dark={v} />)}
          </div>
        </div>
      </Block>

      <Block id="typography" eyebrow="Foundations" title="Typography" note="Inter stack (ShopifyInter not redistributable), base 13/20. Display sizes tighten to −0.02em; body-medium uses −0.01em. Utilities: text-<preset>.">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
          {Object.entries(typography).map(([name, t]) => (
            <div key={name} className="flex min-w-0 flex-col gap-1.5 rounded-lg border border-border-secondary bg-surface-card p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[11px] text-content-tertiary">text-{name}</span>
                <span className="font-mono text-[11px] text-content-tertiary">{t.fontSize}/{t.lineHeight} · {t.fontWeight}{t.letterSpacing ? ` · ${t.letterSpacing}` : ""}</span>
              </div>
              <span className={`text-${name} truncate text-content-primary`}>{name.startsWith("mono") ? "akhm2z-0k.myshopify.com" : name.startsWith("display") ? "Welcome to Shopify" : name.startsWith("heading") ? "Business details" : name.startsWith("button") ? "Add product" : "A title, a price, and a photo is enough."}</span>
              <span className={`text-${name} truncate text-content-secondary`}>{name.startsWith("mono") ? "gid://shopify/Product/1234567890123" : "Rp 18,000 · 24 in stock · 65%"}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-heading-lg">Weights</h3>
          <div className="flex flex-col">
            {weights.map(([label, num, cls]) => (
              <div key={label} className="flex items-baseline gap-4 border-b border-border-secondary py-2">
                <span className="w-40 shrink-0 font-mono text-[11px] text-content-tertiary">{label} · {num}</span>
                <span className={`${cls} text-body-lg text-content-primary`}>Your orders will show here — Rp 18,000</span>
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block id="shape-depth" eyebrow="Foundations" title="Shape & depth" note={`${Object.keys(radii).length} radii, ${Object.keys(shadows).length} shadows (bevels, focus rings, popovers, dialog, toast, save bar) and 4 control heights.`}>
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
            {Object.keys(shadows).map((k) => (
              <div key={k} className={`flex h-16 w-40 items-center justify-center rounded-lg bg-surface-card shadow-${k} text-body-sm text-content-secondary`}>{k}</div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Control heights</h3>
          <div className="flex flex-wrap items-center gap-4">
            {["sm", "md", "lg", "xl"].map((h) => (
              <div key={h} className="flex flex-col items-center gap-1">
                <div className={`flex h-control-${h} w-28 items-center justify-center rounded-pill bg-accent text-button-md text-content-on-accent shadow-button-primary`}>Button</div>
                <span className="font-mono text-[11px] text-content-tertiary">control-{h}</span>
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block id="motion" eyebrow="Foundations" title="Motion" note="100–350 ms, one shared easing vocabulary. Everything is interruptible and prefers-reduced-motion zeroes all durations in theme.generated.css. Hover the tiles to preview.">
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Durations <span className="text-body-md font-normal text-content-tertiary">— --motion-duration-*</span></h3>
          <div className="flex flex-wrap gap-3">
            {durations.map((d) => (
              <div key={d} className="flex w-36 flex-col gap-2 rounded-lg border border-border-secondary bg-surface-card p-3">
                <div className="h-2 w-10 rounded-full bg-accent transition-[width] hover:w-28" style={{ transitionDuration: `var(--${d})`, transitionTimingFunction: "var(--motion-ease)" }} />
                <span className="font-mono text-[11px] text-content-tertiary">{d.replace("motion-duration-", "")} · {String((motion as Record<string, string>)[d])}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Easing <span className="text-body-md font-normal text-content-tertiary">— --motion-ease-*</span></h3>
          <div className="flex flex-wrap gap-3">
            {eases.map((e) => (
              <div key={e} className="flex w-44 flex-col gap-2 rounded-lg border border-border-secondary bg-surface-card p-3">
                <div className="h-3 w-8 rounded-full bg-highlight transition-transform hover:translate-x-20" style={{ transitionDuration: "var(--motion-duration-400)", transitionTimingFunction: `var(--${e})` }} />
                <span className="font-mono text-[11px] text-content-tertiary">{e.replace("motion-", "")}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg">Recipes <span className="text-body-md font-normal text-content-tertiary">— motion/motion.css</span></h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map(([name, cls, desc]) => (
              <div key={name} className="flex items-center gap-3 rounded-lg border border-border-secondary bg-surface-card p-4">
                <button type="button" className={`grid size-10 shrink-0 place-items-center rounded-md outline-none transition-transform ${cls}`} style={{ transitionDuration: "var(--motion-base)", transitionTimingFunction: "var(--motion-ease)" }}>
                  <span className="size-3 rounded-full bg-accent" />
                </button>
                <div className="flex flex-col">
                  <span className="font-mono text-[11px] text-content-tertiary">{name}</span>
                  <span className="text-body-md text-content-secondary">{desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block id="icons" eyebrow="Foundations" title="Icons" note={`${lucideIcons.length} lucide-react icons at 16 px with currentColor (the same set used across the components), plus the Shopify bag glyph and brand lockups.`}>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3 rounded-lg bg-nav-surface px-4 py-3"><PolarisIcon size={28} label="Shopify" /><span className="text-label-md text-white">PolarisIcon</span></div>
          <div className="flex items-center gap-3 rounded-lg border border-border-secondary px-4 py-3"><ShopifyLogo /><span className="font-mono text-mono-sm text-content-tertiary">ShopifyLogo</span></div>
          <div className="flex items-center gap-3 rounded-lg border border-border-secondary px-4 py-3"><ShopifyWordmark className="text-heading-lg" /><span className="font-mono text-mono-sm text-content-tertiary">ShopifyWordmark</span></div>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
          {lucideIcons.map(([name, Icon]) => (
            <div key={name} className="flex flex-col items-center gap-1.5 rounded-lg border border-border-secondary bg-surface-card px-2 py-3">
              <Icon className="size-4 text-icon" />
              <span className="w-full truncate text-center font-mono text-[10px] text-content-tertiary">{name}</span>
            </div>
          ))}
        </div>
      </Block>
    </>
  );
}
