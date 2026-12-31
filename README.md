# Polaris Admin Design System

A code implementation of the **Shopify Admin (Polaris)** design system, measured from the live admin of store `akhm2z-0k`: **85 React components**, tokens and motion on Next.js 16, Tailwind v4 and React 19, with a validator and lint rules that keep screens on-system.

> Unofficial. Not affiliated with or endorsed by Shopify. "Shopify", "Polaris" and the Shopify logo are trademarks of Shopify Inc.
>
> **Inspired by [geist-ds](https://github.com/julianromli/geist-ds)** by Julian Romli — this project follows its structure: `DESIGN.md` as the single source of truth, generated theme + typed tokens, one `.meta.ts` per component, a validator + lint that keep screens on-system, and a showcase plus pattern screens. Thank you for the blueprint.

![The showcase home page: sidebar of foundations and component groups next to the Polaris Admin intro and token counts](.github/assets/showcase.png)

## Highlights

- **Inspired by geist-ds.** The architecture mirrors [julianromli/geist-ds](https://github.com/julianromli/geist-ds): tokens in Markdown → generated theme, component metadata, validator, showcase and patterns — rebuilt for the Shopify Admin (Polaris) look and tokens.
- **One source of truth.** Colors, typography, radii, shadows, spacing and motion live in [`packages/ui/DESIGN.md`](packages/ui/DESIGN.md). A generator turns it into Tailwind v4 theme CSS and typed TypeScript tokens (`bun run ds:theme`).
- **Semantic color roles.** 108 roles (`bg-surface-card`, `text-content-secondary`, `border-border-focus`, `shadow-input-focus`…) with dark twins, so light and dark follow from one `.dark` class.
- **85 components, each with rules.** Every component ships with a `.meta.ts` holding when not to use it, what to use instead, aliases, motion and a canonical example. The showcase renders all of them live.
- **Enforced, not just documented.** `bun run ds:validate` fails if generated files drift from `DESIGN.md`, if a component lacks meta, if the showcase registry misses one, or if components/screens use raw hex colors. ESLint (`@shadcn/lint`) blocks raw colors, off-token arbitrary values and restyling.
- **Motion that respects the user.** Transitions read `--motion-*` tokens; `prefers-reduced-motion` zeroes them; press, field focus, popup, backdrop and drawer recipes are shared.
- **Pattern screens built only from the package** — `home`, `orders`, `products`, `add-product`, `settings` — mirroring the admin screens captured for this system.

## Screenshots

| Showcase: forms & inputs | Pattern: home |
| --- | --- |
| ![Showcase forms section with inputs, textarea, select, combobox, multi-select, checkbox and radio](.github/assets/showcase-forms.png) | ![Home pattern: dark sidebar, welcome heading, prompt composer and three setup cards](.github/assets/pattern-home.png) |

| Pattern: add product | Pattern: settings |
| --- | --- |
| ![Add product pattern: media tile, title, rich text toolbar, options collapse, price field and right rail](.github/assets/pattern-add-product.png) | ![Settings pattern: dark settings panel beside white content with cards, inputs and selects](.github/assets/pattern-settings.png) |

## What's inside

| Category | Components (85) |
| --- | --- |
| Actions | Button, SplitButton, ButtonGroup, LoadMoreButton, CopyButton, Toggle |
| Forms & inputs | Input, Textarea, Select, Combobox, MultiSelect, SearchInput, ClearableInput, Checkbox, RadioGroup, Switch, Slider, Choicebox, Label, ErrorMessage, Fieldset, AddressInput, DestructiveConfirmationInput, Calendar |
| Feedback & status | Badge, StatusDot, Banner, Note, CalloutCard, Feedback, Progress, Gauge, PieGauge, Skeleton, Spinner, LoadingDots, toast, Toaster, ErrorCard, EmptyState, PageHeader, Thumbnail |
| Overlays | ActionMenu, DotsMenu, ContextMenu, Popover, Tooltip, Modal, DestructiveActionModal, Sheet, Drawer, CommandMenu |
| Navigation & layout | Tabs, SideNav, SettingsLayout, Breadcrumbs, Pagination, Collapse, ShowMore, Scroller, Card, GridSystem, Separator, FilterParams, KeyboardInput, ThemeSwitcher, ThemeScope, ThemeScript, ShopifyLogo, ShopifyWordmark, PolarisIcon |
| Data, code & media | Avatar, AvatarGroup, Entity, DescriptionList, Table, Code, CodeBlock, Snippet, Terminal, TextWithCopyButton, MiddleTruncate, RelativeTime, JsonView, FileTree |

## Tech stack

[Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com) · [Base UI](https://base-ui.com) (dialogs, menus, popovers, tabs, tooltips) · [Sonner](https://sonner.emilkowal.ski) · [lucide-react](https://lucide.dev) · [Bun](https://bun.sh) workspaces · TypeScript

## Repository layout

```
.
├── packages/ui            @polaris-ds/ui: the design system
│   ├── DESIGN.md          tokens and rules (source of truth)
│   ├── scripts/           ds-theme (generator) and ds-validate (validator)
│   └── src/
│       ├── components/    85 components + *.meta.ts + motion/motion.css
│       ├── lib/           cn() with registered token vocabularies, generated tokens
│       └── styles/        generated theme and the package stylesheet
└── apps/docs              Next.js app: showcase (home) and pattern screens
```

## Getting started

Requires [Bun](https://bun.sh) 1.4 or later.

```sh
bun install
bun run dev
```

Then open:

- `http://localhost:3000` — the showcase: foundations, then every component in every state, light and dark.
- `http://localhost:3000/patterns/home` (also `orders`, `products`, `add-product`, `settings`) — full admin screens built only from the package.

### Scripts

Run these from the repository root.

| Command | What it does |
| --- | --- |
| `bun run dev` | Starts the docs app |
| `bun run build` | Production build of the docs app |
| `bun run typecheck` | Type-checks the package and the app |
| `bun run lint` | ESLint, including the `@shadcn/lint` design rules |
| `bun run ds:theme` | Regenerates the theme after editing `DESIGN.md` |
| `bun run ds:validate` | Runs the design-system validator (`ds:ci` in CI) |

## Using the package in an app

`@polaris-ds/ui` ships TypeScript source, so your bundler compiles it with your app.

1. Add the dependency: `"@polaris-ds/ui": "workspace:*"`.
2. In `next.config.ts`, add `transpilePackages: ["@polaris-ds/ui"]`.
3. In your global stylesheet, import the package after Tailwind:

   ```css
   @import "tailwindcss";
   @import "@polaris-ds/ui/styles.css";
   ```

4. Load Inter and JetBrains Mono (`next/font/google` with `--font-inter` / `--font-jetbrains-mono`) and mount `<Toaster />` and `<ThemeScript />` in the root layout.
5. Import components:

   ```tsx
   import { Button } from "@polaris-ds/ui/components/button";

   export function SaveBar() {
     return <Button variant="primary">Save product</Button>;
   }
   ```

## Working on the design system

- **Tokens:** edit `packages/ui/DESIGN.md`, then run `bun run ds:theme`. Never edit `*.generated.*`; the validator fails if they drift from `DESIGN.md`.
- **Components:** read the component's `.meta.ts` before using or changing it. A new component needs a meta file, a registry entry in `apps/docs/src/app/_showcase/registry.ts` and a demo in `_showcase/demos.tsx`.
- **Before committing:** `bun run typecheck`, `bun run lint`, `bun run ds:validate` and `bun run build` must all pass. CI runs the same checks on every push to `main` and every pull request.
- **Coding agents:** [`AGENTS.md`](AGENTS.md) holds the rules.

Token values and component geometry were measured from the live Shopify admin (computed CSS custom properties `--p-*` and computed styles). The public [Polaris API reference](https://shopify.dev/docs/api/polaris) was used as a naming and guidance cross-check for component inventory and usage rules.

## Credits & inspiration

- **Inspired by [geist-ds](https://github.com/julianromli/geist-ds)** by [Julian Romli](https://github.com/julianromli) — the repository layout (`packages/ui` + `apps/docs`), the `DESIGN.md` → generated theme pipeline, per-component `.meta.ts` files, the validator/ESLint enforcement and the showcase + pattern screens are modelled on that project.
- Tokens and visual specs were measured from the live Shopify Admin (store `akhm2z-0k`); the public [Polaris API reference](https://shopify.dev/docs/api/polaris) was used as a naming/guidance cross-check.
- Unofficial, not affiliated with or endorsed by Shopify or Vercel. "Shopify", "Polaris" and the Shopify logo are trademarks of Shopify Inc.
