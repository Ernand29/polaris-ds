"use client";
import * as React from "react";
import { Check, Copy, Github } from "lucide-react";
import { motion, roleHex, typography } from "@polaris-ds/ui/lib/design-tokens.generated";
import { componentRegistry } from "./registry";
import { iconCount } from "./icons";

const SOURCE = "git clone https://github.com/Ernand29/polaris-ds";

function CopySource() {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      type="button"
      aria-label="Copy git clone command"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(SOURCE);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          setCopied(false);
        }
      }}
      className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-[5px] text-icon-secondary outline-none hover:bg-surface-hover hover:text-icon focus-visible:shadow-item-focus"
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  );
}

/** Geist's hero layout, sized the same (64px title, 20/36 intro, hairline stat strip, source row). */
export function Hero() {
  const stats = [
    { value: componentRegistry.length, label: "Components" },
    { value: Object.keys(roleHex).length, label: "Color roles" },
    { value: Object.keys(typography).length, label: "Type presets" },
    { value: Object.keys(motion).length, label: "Motion tokens" },
    { value: iconCount, label: "Icons" },
  ];
  return (
    <section className="flex flex-col gap-10 px-6 pb-14 pt-16 md:px-10 md:pt-20">
      <div className="flex max-w-180 flex-col gap-5">
        <span className="inline-flex h-5 shrink-0 items-center gap-1 self-start whitespace-nowrap rounded-full bg-surface-subtle px-1.5 text-[11px] font-medium leading-4 text-content-secondary">
          Unofficial · ported 1:1 from Paper
        </span>
        <h1 className="text-balance text-[44px] font-semibold leading-[44px] tracking-[-0.06em] text-content-primary md:text-[64px] md:leading-[64px]">
          Polaris Admin Design System
        </h1>
        <p className="text-pretty text-[20px] leading-[36px] text-content-secondary">
          Tokens, components and motion for building interfaces that look and behave like Shopify Admin. Everything on this page is the real component, in every state, in the single light theme Shopify Admin uses.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#actions-inputs" className="inline-flex h-9 items-center justify-center rounded-[6px] bg-accent px-3 text-[14px] font-medium text-content-on-accent transition-colors hover:bg-accent-hover">
            Browse components
          </a>
          <a href="https://github.com/Ernand29/polaris-ds" target="_blank" rel="noreferrer" className="inline-flex h-9 items-center justify-center gap-2 rounded-[6px] bg-surface-card px-3 text-[14px] font-medium text-content-primary shadow-bevel transition-colors hover:bg-surface-hover">
            <Github className="size-4" /> View on GitHub
          </a>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md bg-border ring-1 ring-border @min-[40rem]:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 bg-surface-page p-5 last:col-span-2 @min-[40rem]:last:col-span-1">
            <dt className="text-body-md text-content-secondary">{s.label}</dt>
            <dd className="text-[32px] font-semibold leading-[40px] tracking-[-1.28px] tabular-nums text-content-primary">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex max-w-180 flex-col gap-2">
        <p className="text-body-md text-content-secondary">Get the source</p>
        <div className="flex min-h-10 items-center gap-2 rounded-[6px] bg-surface-page pl-3 pr-1.5 text-content-primary ring-1 ring-border">
          <pre className="flex-1 overflow-x-auto py-2 font-mono text-mono-sm">$ {SOURCE}</pre>
          <CopySource />
        </div>
      </div>
    </section>
  );
}
