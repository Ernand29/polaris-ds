# AGENTS.md — working on polaris-ds

Polaris Admin design system, measured from the live Shopify admin (store `akhm2z-0k`). Unofficial, not affiliated with Shopify.

## Source of truth
- `packages/ui/DESIGN.md` holds every token (color roles, type presets, radii, shadows, motion). Edit it, then run `bun run ds:theme`. Never edit `*.generated.*`.
- Components live in `packages/ui/src/components/<name>.tsx` with a sibling `<name>.meta.ts` (when not to use it, what to use instead, canonical example). Read the meta before changing or using a component.
- The showcase (`apps/docs/src/app/page.tsx`) renders every component from `_showcase/registry.ts` and `_showcase/demos.tsx`. A new component needs: component, meta, registry entry, demo cell.

## Rules
- Components use only role utilities (`bg-surface-card`, `text-content-secondary`, `ring-border-control`, `shadow-input-focus`…), type presets (`text-body-md`), radii and control heights (`h-control-md`). No hex values, no arbitrary colors.
- Screens (`apps/docs/src/app/patterns/*`) compose package components; they may pass layout classes only, never restyle colors or typography.
- Motion reads `--motion-*` tokens via `[transition-duration:var(--motion-fast)]` or the recipes in `components/motion/motion.css`; reduced motion zeroes them.
- Before committing: `bun run ds:validate`, `bun run typecheck`, `bun run lint`, `bun run build`.

## Layout
- `packages/ui` — `@polaris-ds/ui`: components (85), meta, generated theme and tokens, generator + validator scripts.
- `apps/docs` — Next.js 16 showcase (home) and pattern screens (`/patterns/home`, `/patterns/orders`, `/patterns/products`, `/patterns/add-product`, `/patterns/settings`).
