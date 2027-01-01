import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@polaris-ds/ui/components/badge";
import { PolarisIcon } from "@polaris-ds/ui/components/polaris-icon";
import { exampleLinks, foundationLinks, patternLinks, sections } from "./_showcase/registry";
import { ShowcaseSection } from "./_showcase/showcase-grid";
import { Foundations } from "./_showcase/foundations";
import { ExamplesSection } from "./_showcase/examples";
import { Hero } from "./_showcase/hero";

function NavLabel({ children }: { children: React.ReactNode }) {
  return <span className="px-2 pb-1 text-body-sm font-medium text-nav-foreground-quiet">{children}</span>;
}

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-surface-page text-content-primary">
      <header className="sticky top-0 z-40 border-b border-border bg-surface-page">
        <div className="mx-auto flex h-14 w-full max-w-360 items-center justify-between gap-4 px-4 md:px-6">
          <a href="#top" className="flex items-center gap-3 rounded-sm outline-none focus-visible:shadow-item-focus">
            <PolarisIcon size={20} label="Shopify" />
            <span className="text-heading-lg text-content-primary">Polaris Admin</span>
            <Badge tone="neutral" className="hidden sm:inline-flex">Design System</Badge>
          </a>
          <div className="flex items-center gap-2">
            <a href="https://github.com/Ernand29/polaris-ds" target="_blank" rel="noreferrer" aria-label="View on GitHub" className="inline-flex size-8 items-center justify-center rounded-full bg-surface-card text-icon shadow-bevel outline-none transition-colors hover:bg-surface-hover focus-visible:shadow-input-focus">
              <Github className="size-4" />
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-360 flex-1">
        <aside className="sticky top-0 -mt-14 hidden h-dvh w-64 shrink-0 overflow-y-auto border-r border-nav-border bg-nav-surface pt-14 text-nav-foreground [scrollbar-color:var(--color-nav-border)_transparent] [scrollbar-width:thin] lg:block">
          <div className="flex flex-col gap-6 px-4 py-8">
            <nav aria-label="Foundations" className="flex flex-col gap-0.5">
              <NavLabel>Foundations</NavLabel>
              {foundationLinks.map((l) => (
                <a key={l.href} href={l.href} className="rounded-sm px-2 py-1.5 text-label-md text-nav-foreground transition-colors hover:bg-nav-item-hover hover:text-nav-foreground-strong">{l.label}</a>
              ))}
            </nav>
            <nav aria-label="Components" className="flex flex-col gap-0.5">
              <NavLabel>Components</NavLabel>
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="rounded-sm px-2 py-1.5 text-label-md text-nav-foreground transition-colors hover:bg-nav-item-hover hover:text-nav-foreground-strong">{s.title}</a>
              ))}
            </nav>
            <nav aria-label="Examples" className="flex flex-col gap-0.5">
              <NavLabel>Examples</NavLabel>
              {exampleLinks.map((l) => (
                <a key={l.href} href={l.href} className="rounded-sm px-2 py-1.5 text-label-md text-nav-foreground transition-colors hover:bg-nav-item-hover hover:text-nav-foreground-strong">{l.label}</a>
              ))}
            </nav>
            <nav aria-label="Patterns" className="flex flex-col gap-0.5">
              <NavLabel>Patterns</NavLabel>
              {patternLinks.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center justify-between rounded-sm px-2 py-1.5 text-label-md text-nav-foreground transition-colors hover:bg-nav-item-hover hover:text-nav-foreground-strong">
                  {p.label}
                  <ArrowUpRight className="size-3.5 text-nav-foreground-quiet" />
                </a>
              ))}
            </nav>
            <div className="px-2 text-body-sm text-nav-foreground-quiet">Every component ships with a <span className="font-mono">.meta.ts</span>: when not to use it, what to use instead and a canonical example.</div>
          </div>
        </aside>

        <main id="top" className="@container flex min-w-0 flex-1 flex-col">
          <Hero />
          <Foundations />
          {sections.map((s) => <ShowcaseSection key={s.id} section={s} />)}
          <ExamplesSection />
          <footer className="flex flex-col gap-2 border-t border-border px-6 py-10 text-body-sm text-content-secondary md:flex-row md:justify-between md:px-10">
            <p className="max-w-2xl">Unofficial. Not affiliated with or endorsed by Shopify. Shopify, Polaris and the Shopify logo are trademarks of Shopify Inc.</p>
            <p className="shrink-0">Layout after <a href="https://github.com/julianromli/geist-ds" className="text-content-link hover:underline">geist-ds</a> · tokens measured from the live admin</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
