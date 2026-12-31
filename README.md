# Polaris Admin Design System

A code implementation of the **Shopify Admin (Polaris)** design system, measured from the live admin of store `my-store`: **85 React components**, tokens and motion on Next.js 16, Tailwind v4 and React 19, with a validator and lint rules that keep screens on-system.

> Unofficial. Not affiliated with or endorsed by Shopify. "Shopify", "Polaris" and the Shopify logo are trademarks of Shopify Inc.
>
> **Inspired by [geist-ds](https://github.com/julianromli/geist-ds)** by Julian Romli — the repository structure, `DESIGN.md` pipeline, component metadata, validator/lint enforcement and showcase/pattern layout follow that project. The design system itself (tokens, components, states, tones) is taken from the live Shopify Admin, not from geist.

![The showcase home page: a full-height sidebar of foundations and component groups next to the Polaris Admin Design System intro and token counts](.github/assets/showcase.webp)

## Highlights

- **One source of truth.** Colors, typography, radii, shadows, spacing and motion live in [`packages/ui/DESIGN.md`](packages/ui/DESIGN.md). A generator turns it into Tailwind v4 theme CSS and typed TypeScript tokens (`bun run ds:theme`).
- **118 semantic color roles.** (`bg-surface-card`, `text-content-secondary`, `border-border-focus`, `shadow-input-focus`, `bg-fill-tertiary`, `fill-success-accent`…) with dark twins, so light and dark follow from one `.dark` class. Values were read from the admin's computed `--p-*` tokens; accent fills for progress/gauge come from `.Polaris-ProgressBar`.
- **85 components, each with rules.** Every component ships with a `.meta.ts` holding when not to use it, what to use instead, aliases, motion and a canonical example. The showcase renders all of them in every state.
- **Grounded in Shopify Admin.** `Note` and `Banner` use the four real Polaris Banner tones (`info`, `success`, `warning` → caution surface, `critical`); `Gauge`, `PieGauge` and `Progress` use the Polaris ProgressBar accent tokens (`bg-brand-accent`, `bg-success-accent`, `bg-critical-accent`, `bg-highlight-accent`, `bg-fill-tertiary` track).
- **Enforced, not just documented.** `bun run ds:validate` fails if generated files drift from `DESIGN.md`, if a component lacks meta, if the showcase registry misses one, or if components/screens use raw hex colors. ESLint (`@shadcn/lint`) blocks raw colors, off-token arbitrary values and restyling.
- **Motion that respects the user.** 24 motion tokens (durations, easings + semantic pairs); transitions read `--motion-*` tokens; `prefers-reduced-motion` zeroes them.
- **Pattern screens built only from the package** — `home`, `orders`, `products`, `add-product`, `settings` — plus a composite **Notification settings** example.

## Screenshots

The showcase renders every component in every state; foundations are shown in use (contrast matrix, measured typography, playable motion tiles, 117 icons). Pattern screens are built only from the package's components and color roles; the Home, Add product and Settings images are manual 1:1 rebuilds of the live Shopify admin screens.

<table>
  <tr>
    <td width="50%"><img src=".github/assets/showcase-actions.webp" alt="Showcase: Actions &amp; inputs — button variants/sizes/states, button groups, load more, copy and toggle"></td>
    <td width="50%"><img src=".github/assets/showcase-feedback-dark.webp" alt="Showcase in dark mode: Feedback &amp; status — Notes in every Polaris tone, toasts and badges"></td>
  </tr>
  <tr>
    <td align="center"><sub>Showcase: actions &amp; inputs</sub></td>
    <td align="center"><sub>Showcase: feedback &amp; status, dark mode</sub></td>
  </tr>
  <tr>
    <td><img src=".github/assets/pattern-home.webp" alt="Home dashboard: manual 1:1 rebuild of the Shopify admin home — dark sidebar, trial lock bar, welcome heading, prompt composer and three setup cards"></td>
    <td><img src=".github/assets/pattern-add-product.webp" alt="Add product: manual 1:1 rebuild of the Shopify admin Add product page — media tiles, focused title input, rich text editor, collapsed options, price field and right rail"></td>
  </tr>
  <tr>
    <td align="center"><sub>Home dashboard — manual 1:1 rebuild</sub></td>
    <td align="center"><sub>Add product — manual 1:1 rebuild</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src=".github/assets/pattern-settings.webp" alt="Settings General: manual 1:1 rebuild of the Shopify admin settings page — settings sidebar and My Store general settings"></td>
  </tr>
  <tr>
    <td width="50%" align="center"><sub>Settings — manual 1:1 rebuild</sub></td>
  </tr>
</table>

## What's inside

| Category | Components (85) |
| --- | --- |
| Actions & inputs | Button, SplitButton, ButtonGroup, LoadMoreButton, CopyButton, Toggle, Input, Textarea, SearchInput, ClearableInput |
| Selection & forms | Select, Combobox, MultiSelect, Checkbox, RadioGroup, Switch, Slider, Choicebox, Label, ErrorMessage, Fieldset, AddressInput, DestructiveConfirmationInput, Calendar |
| Feedback & status | Note, toast(), Toaster, Badge, StatusDot, Feedback, Progress, Gauge, PieGauge, Skeleton, Spinner, LoadingDots, Thumbnail |
| Banners & states | Banner, CalloutCard, ErrorCard, EmptyState |
| Navigation & data | Tabs, Breadcrumbs, Pagination, FilterParams, PageHeader, Entity, DescriptionList, Table |
| Navigation & utilities | KeyboardInput, Collapse, ShowMore, ThemeSwitcher, ThemeScope, ThemeScript |
| Page layout | Card, GridSystem, Separator, Scroller, SideNav, SettingsLayout |
| Overlays | ActionMenu, DotsMenu, ContextMenu, Popover, Tooltip, Modal, DestructiveActionModal, Sheet, Drawer, CommandMenu |
| Data, code & media | Avatar, AvatarGroup, Code, CodeBlock, Snippet, Terminal, TextWithCopyButton, MiddleTruncate, RelativeTime, JsonView, FileTree |
| Brand | ShopifyLogo, ShopifyWordmark, PolarisIcon |

**Foundations in the showcase:** Color (contrast matrix + nested surfaces + 118 roles / 97 primitives / 15 static), Typography (15 presets, values measured from rendered text), Shape & depth (9 radii, 18 shadows, 4 control heights), Motion (9 playable tiles + 10 durations + 6 easings + 6 recipes), Icons (117: 114 lucide + 3 brand).

## Tech stack

[Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com) · [Base UI](https://base-ui.com) (dialogs, menus, popovers, tabs, tooltips) · [Sonner](https://sonner.emilkowal.ski) · [lucide-react](https://lucide.dev) · [Bun](https://bun.sh) workspaces · TypeScript

## Repository layout

```
.
├── packages/ui              @polaris-ds/ui: the design system
│   ├── DESIGN.md            tokens and rules (source of truth)
│   ├── scripts/             ds-theme (generator) and ds-validate (validator)
│   └── src/
│       ├── components/      85 components + *.meta.ts + motion/motion.css
│       ├── lib/             cn() with registered token vocabularies, button-variants (server-safe), generated tokens
│       └── styles/          generated theme and the package stylesheet
└── apps/docs                Next.js app: showcase (home), examples and pattern screens
    └── src/app/
        ├── _showcase/       hero, section shell, grid, foundations, color contrast, typography, motion, icons, examples
        └── patterns/        home, orders, products, add-product, settings
```

## Getting started

Requires [Bun](https://bun.sh) 1.4 or later.

```sh
bun install
bun run dev
```

Then open:

- `http://localhost:3000` — the showcase: hero, foundations, every component section (85 components in every state), Notification settings example. The theme follows the system by default (light or dark), with a toggle in the header.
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

CI (`.github/workflows/ci.yml`) runs `ds:ci`, `typecheck`, `lint` and `build` on every push to `main` and every pull request.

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
- **Showcase layout:** the section/grid/cell shell in `_showcase/section.tsx` and `_showcase/showcase-grid.tsx` mirrors geist-ds (32px section titles, container-query hairline grids, per-section column counts and wide cells). Keep the layout; keep the content Polaris.
- **Before committing:** `bun run typecheck`, `bun run lint`, `bun run ds:validate` and `bun run build` must all pass.
- **Coding agents:** [`AGENTS.md`](AGENTS.md) holds the rules.

Token values and component geometry were measured from the live Shopify admin (computed CSS custom properties `--p-*`, computed styles, and the admin's Polaris CSS such as `.Polaris-Banner__BannerContent` and `.Polaris-ProgressBar`). The public [Polaris API reference](https://shopify.dev/docs/api/polaris) was used as a naming and guidance cross-check.

## Credits & inspiration

- **Inspired by [geist-ds](https://github.com/julianromli/geist-ds)** by [Julian Romli](https://github.com/julianromli) — the repository layout (`packages/ui` + `apps/docs`), the `DESIGN.md` → generated theme pipeline, per-component `.meta.ts` files, the validator/ESLint enforcement, the showcase layout (sidebar, hero, section shell, container-query grid, wide cells, footer) and the pattern screens are modelled on that project.
- Design values (colors, type, radii, shadows, motion, component tones) come from the live Shopify Admin of store `my-store`; the public [Polaris API reference](https://shopify.dev/docs/api/polaris) was used as a naming/guidance cross-check.
- Unofficial, not affiliated with or endorsed by Shopify or Vercel. "Shopify", "Polaris" and the Shopify logo are trademarks of Shopify Inc.
