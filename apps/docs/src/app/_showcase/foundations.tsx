import * as React from "react";
import { roleHex, colorPrimitives, radii, shadows } from "@polaris-ds/ui/lib/design-tokens.generated";
import { PolarisIcon } from "@polaris-ds/ui/components/polaris-icon";
import { ShopifyLogo } from "@polaris-ds/ui/components/shopify-logo";
import { ShopifyWordmark } from "@polaris-ds/ui/components/shopify-wordmark";
import { Input } from "@polaris-ds/ui/components/input";
import { Button } from "@polaris-ds/ui/components/button";
import { ColorContrast } from "./color-contrast";
import { TypographySpecimen } from "./typography-specimen";
import { MotionDemos } from "./motion-demos";
import { lucideIcons, iconCount } from "./icons";

const shadowClass: Record<string, string> = {
  bevel: "shadow-bevel", "100": "shadow-100", "200": "shadow-200", "300": "shadow-300", "600": "shadow-600",
  container: "shadow-container", input: "shadow-input", "input-focus": "shadow-input-focus", "input-critical": "shadow-input-critical",
  "input-critical-focus": "shadow-input-critical-focus", "item-focus": "shadow-item-focus", popover: "shadow-popover",
  dialog: "shadow-dialog", toast: "shadow-toast", "save-bar": "shadow-save-bar", "button-primary": "shadow-button-primary",
  "button-hover": "shadow-button-hover", "nav-selected": "shadow-nav-selected",
};
const controlClass: Record<string, string> = {
  sm: "h-control-sm", md: "h-control-md", lg: "h-control-lg", xl: "h-control-xl",
};
const nestedSurfaces = [
  { role: "surface-page", cls: "bg-surface-page", label: "surface-page" },
  { role: "surface-subtle", cls: "bg-surface-subtle", label: "surface-subtle" },
  { role: "surface-sunken", cls: "bg-surface-sunken", label: "surface-sunken" },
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
      <Block
        id="color"
        eyebrow="Foundations"
        title="Color"
        note="Each text role as a sentence on every surface it sits on, with the measured contrast. ✕ marks anything under 4.5:1. Below: the nested surfaces, then the full token reference generated from DESIGN.md."
      >
        <ColorContrast />

        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg text-content-primary">Surfaces nested: <span className="font-mono text-body-md font-normal text-content-secondary">page › subtle › sunken</span></h3>
          <div className={`rounded-xl p-4 ${nestedSurfaces[0].cls}`}>
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-content-tertiary"><span>{nestedSurfaces[0].label}</span><span>{roleHex[nestedSurfaces[0].role]?.light}</span></div>
            <div className={`rounded-lg p-4 ${nestedSurfaces[1].cls}`}>
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-content-tertiary"><span>{nestedSurfaces[1].label}</span><span>{roleHex[nestedSurfaces[1].role]?.light}</span></div>
              <div className={`rounded-md border border-border-secondary p-4 ${nestedSurfaces[2].cls}`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-label-md text-content-primary">Business details</span>
                    <span className="text-body-md text-content-secondary">My Store - entity · Indonesia</span>
                  </div>
                  <Button variant="secondary" size="sm">Edit</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-heading-lg text-content-primary">Token reference</h3>
            <p className="max-w-2xl text-body-md text-content-secondary">{roleEntries.length} semantic roles + {Object.keys(primLight).length} light primitives with dark twins + {statics.length} static brand/nav colours. Each tile shows light on the left, dark on the right.</p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-label-md font-semibold text-content-primary">Semantic roles <span className="font-normal text-content-tertiary">— components use only these</span></h4>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {roleEntries.map(([role, v]) => <ColorTile key={role} name={role} light={v.light} dark={v.dark} />)}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-label-md font-semibold text-content-primary">Primitives <span className="font-normal text-content-tertiary">— scale, light and dark twins</span></h4>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {Object.keys(primLight).map((k) => <ColorTile key={k} name={k} light={primLight[k]} dark={primDark[k] ?? primLight[k]} />)}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-label-md font-semibold text-content-primary">Static <span className="font-normal text-content-tertiary">— same in both modes</span></h4>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {statics.map(([k, v]) => <ColorTile key={k} name={k} light={v} dark={v} />)}
            </div>
          </div>
        </div>
      </Block>

      <Block id="typography" eyebrow="Foundations" title="Typography" note="One row per preset, with the typeface, size/line height, weight and tracking read from the rendered text. Inter stack, base 13/20; utilities: text-<preset>.">
        <TypographySpecimen />
      </Block>

      <Block id="shape-depth" eyebrow="Foundations" title="Shape & depth" note="Radii on same-size boxes, nested the way the product nests them (input + button in a card), then every shadow on the page surface plus the control heights.">
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg text-content-primary">Radii</h3>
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
          <h3 className="text-heading-lg text-content-primary">Nested: input + button in a card <span className="font-mono text-body-md font-normal text-content-tertiary">rounded-lg, p-6</span></h3>
          <div className="max-w-md rounded-lg bg-surface-card p-6 shadow-100">
            <Input label="Project name" defaultValue="Linen shirt" help="Shown on the product page and checkout." />
            <div className="mt-4 flex items-center gap-2">
              <Button variant="primary">Create product</Button>
              <Button variant="secondary">Cancel</Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg text-content-primary">Shadows <span className="font-mono text-body-md font-normal text-content-tertiary">— every elevation token on the page surface</span></h3>
          <div className="flex flex-wrap gap-3">
            {Object.keys(shadows).map((k) => (
              <div key={k} className={`flex h-16 w-40 items-center justify-center rounded-lg bg-surface-card ${shadowClass[k] ?? ""} text-body-sm text-content-secondary`}>{k}</div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-heading-lg text-content-primary">Control heights</h3>
          <div className="flex flex-wrap items-center gap-4">
            {Object.entries(controlClass).map(([h, cls]) => (
              <div key={h} className="flex flex-col items-center gap-1">
                <div className={`flex ${cls} w-28 items-center justify-center rounded-pill bg-accent text-button-md text-content-on-accent shadow-button-primary`}>Button</div>
                <span className="font-mono text-[11px] text-content-tertiary">control-{h}</span>
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block id="motion" eyebrow="Foundations" title="Motion" note="One tile per semantic motion token, paired with the easing its intent uses. Press Play; nothing loops. Every value is read from the rendered element, and prefers-reduced-motion zeroes all durations.">
        <MotionDemos />
      </Block>

      <Block id="icons" eyebrow="Foundations" title="Icons" note={`${iconCount} icons at 16px — ${lucideIcons.length} lucide-react UI icons with currentColor plus ${iconCount - lucideIcons.length} brand marks (PolarisIcon, ShopifyLogo, ShopifyWordmark).`}>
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
