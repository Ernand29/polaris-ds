---
version: alpha
name: Polaris Admin
description: >-
  Shopify Admin (Polaris) design system, measured from the live admin of the
  akhm2z-0k store: colors, type, radii, elevation and motion. Primitives keep
  Polaris names; components use only the roles below. Edit this file, then run
  `bun run ds:theme` to regenerate the theme.

colors:
  # Light-mode primitives. Emitted as --color-<name>; under .dark each one
  # points at its scale-dark twin.
  scale:
    bg: "#ffffff"
    bg-surface: "#ffffff"
    bg-surface-secondary: "#f7f7f7"
    bg-surface-tertiary: "#f2f2f2"
    bg-surface-hover: "#f7f7f7"
    bg-surface-active: "#f2f2f2"
    bg-surface-selected: "#ebebeb"
    bg-surface-disabled: "#00000008"
    bg-surface-inverse: "#1b1b1b"
    bg-surface-critical: "#ffe7e6"
    bg-surface-critical-hover: "#ffd0cc"
    bg-surface-success: "#e8fcd9"
    bg-surface-warning: "#ffeddb"
    bg-surface-info: "#d2f6fe"
    bg-surface-caution: "#fff5c5"
    bg-fill: "#f2f2f2"
    bg-fill-hover: "#ebebeb"
    bg-fill-active: "#dddddd"
    bg-fill-secondary: "#ebebeb"
    bg-fill-secondary-hover: "#dddddd"
    bg-fill-disabled: "#00000008"
    bg-fill-inverse: "#1b1b1b"
    bg-fill-inverse-hover: "#4a4a4a"
    bg-fill-critical: "#ffe7e6"
    bg-fill-critical-secondary: "#ffd0cc"
    bg-fill-success: "#e8fcd9"
    bg-fill-warning: "#ffeddb"
    bg-fill-info: "#d2f6fe"
    bg-fill-caution: "#fff5c5"
    bg-fill-transparent: "#0000000d"
    bg-accent: "#101010"
    bg-accent-hover: "#0a0a0a"
    bg-accent-active: "#0a0a0a"
    bg-highlight: "#195ae8"
    text: "#101010"
    text-secondary: "#4a4a4a"
    text-tertiary: "#606060"
    text-disabled: "#a6a6a6"
    text-inverse: "#fcfcfc"
    text-inverse-secondary: "#a6a6a6"
    text-link: "#1650d0"
    text-link-hover: "#1347b9"
    text-link-active: "#0d3faa"
    text-critical: "#360200"
    text-critical-secondary: "#7e100c"
    text-success: "#0f2400"
    text-success-secondary: "#214b03"
    text-warning: "#381600"
    text-warning-secondary: "#6f2e01"
    text-info: "#002c38"
    text-info-secondary: "#01596f"
    text-caution: "#312500"
    text-caution-secondary: "#574100"
    text-on-accent: "#ffffff"
    text-brand: "#101010"
    text-brand-on-accent: "#ffffff"
    text-ai: "#20016f"
    text-highlight: "#01246f"
    icon: "#101010"
    icon-secondary: "#606060"
    icon-tertiary: "#707070"
    icon-disabled: "#a6a6a6"
    icon-hover: "#0a0a0a"
    icon-secondary-hover: "#4a4a4a"
    icon-critical: "#4d0502"
    icon-success: "#183701"
    icon-warning: "#532100"
    icon-info: "#004253"
    icon-brand: "#0a0a0a"
    icon-ai: "#20016f"
    icon-inverse: "#fcfcfc"
    border: "#dddddd"
    border-secondary: "#f2f2f2"
    border-tertiary: "#c0c0c0"
    border-hover: "#d0d0d0"
    border-disabled: "#f7f7f7"
    border-focus: "#5083f0"
    border-highlight: "#5083f0"
    border-inverse: "#606060"
    border-info: "#8ce1f8"
    border-critical-secondary: "#f89996"
    border-ai-secondary: "#8c70f8"
    border-control: "#8a8a8a"
    bg-brand-accent: "#101010"
    bg-success-accent: "#8ae156"
    bg-critical-accent: "#d82019"
    bg-caution-accent: "#ffdd34"
    bg-highlight-accent: "#195ae8"
    bg-ai-accent: "#7854f6"
    bg-fill-tertiary: "#dddddd"
    bg-fill-tertiary-hover: "#d0d0d0"
    bg-fill-tertiary-active: "#c0c0c0"
    status-success: "#1a9d4b"
    status-warning: "#f5a524"
    status-critical: "#e5484d"
    status-lime: "#7e9112"
    bg-ai: "#ede6fe"
  # Dark-mode twins. Emitted as --color-dark-<name>.
  scale-dark:
    bg: "#1a1a1a"
    bg-surface: "#303030"
    bg-surface-secondary: "#262626"
    bg-surface-tertiary: "#1f1f1f"
    bg-surface-hover: "#3a3a3a"
    bg-surface-active: "#404040"
    bg-surface-selected: "#404040"
    bg-surface-disabled: "#ffffff0d"
    bg-surface-inverse: "#f2f2f2"
    bg-surface-critical: "#4a1a19"
    bg-surface-critical-hover: "#5c211f"
    bg-surface-success: "#1d3a12"
    bg-surface-warning: "#452a0d"
    bg-surface-info: "#103a45"
    bg-surface-caution: "#3d320f"
    bg-fill: "#3a3a3a"
    bg-fill-hover: "#444444"
    bg-fill-active: "#4f4f4f"
    bg-fill-secondary: "#404040"
    bg-fill-secondary-hover: "#4a4a4a"
    bg-fill-disabled: "#ffffff0d"
    bg-fill-inverse: "#f2f2f2"
    bg-fill-inverse-hover: "#d6d6d6"
    bg-fill-critical: "#5a211f"
    bg-fill-critical-secondary: "#6e2725"
    bg-fill-success: "#22421a"
    bg-fill-warning: "#4d3110"
    bg-fill-info: "#123f4b"
    bg-fill-caution: "#443812"
    bg-fill-transparent: "#ffffff14"
    bg-accent: "#f2f2f2"
    bg-accent-hover: "#ffffff"
    bg-accent-active: "#dddddd"
    bg-highlight: "#2b5fd9"
    text: "#f3f3f3"
    text-secondary: "#c8c8c8"
    text-tertiary: "#ababab"
    text-disabled: "#7a7a7a"
    text-inverse: "#101010"
    text-inverse-secondary: "#7a7a7a"
    text-link: "#8ab4ff"
    text-link-hover: "#a6c8ff"
    text-link-active: "#bfd7ff"
    text-critical: "#ffd0cc"
    text-critical-secondary: "#f0a09b"
    text-success: "#c8f0b0"
    text-success-secondary: "#a0d382"
    text-warning: "#ffd9b0"
    text-warning-secondary: "#e8b37a"
    text-info: "#b6e9f5"
    text-info-secondary: "#86cfe0"
    text-caution: "#ffefb0"
    text-caution-secondary: "#e0c777"
    text-on-accent: "#101010"
    text-brand: "#f3f3f3"
    text-brand-on-accent: "#101010"
    text-ai: "#e5d8ff"
    text-highlight: "#cfe0ff"
    icon: "#f3f3f3"
    icon-secondary: "#c8c8c8"
    icon-tertiary: "#ababab"
    icon-disabled: "#7a7a7a"
    icon-hover: "#ffffff"
    icon-secondary-hover: "#dddddd"
    icon-critical: "#ffb4b0"
    icon-success: "#b5e89c"
    icon-warning: "#ffc58e"
    icon-info: "#9adcec"
    icon-brand: "#f3f3f3"
    icon-ai: "#d9c4ff"
    icon-inverse: "#101010"
    border: "#4a4a4a"
    border-secondary: "#3a3a3a"
    border-tertiary: "#696969"
    border-hover: "#5c5c5c"
    border-disabled: "#2e2e2e"
    border-focus: "#7aa7ff"
    border-highlight: "#7aa7ff"
    border-inverse: "#8a8a8a"
    border-info: "#3d7d8c"
    border-critical-secondary: "#8a3a36"
    border-ai-secondary: "#6a54c9"
  # Same value in both modes. Emitted as --color-static-<name>.
    border-control: "#8a8a8a"
    bg-brand-accent: "#f2f2f2"
    bg-success-accent: "#8ae156"
    bg-critical-accent: "#ff6a5e"
    bg-caution-accent: "#ffdd34"
    bg-highlight-accent: "#2b5fd9"
    bg-ai-accent: "#9b7df9"
    bg-fill-tertiary: "#4f4f4f"
    bg-fill-tertiary-hover: "#5c5c5c"
    bg-fill-tertiary-active: "#696969"
    status-success: "#3fbf72"
    status-warning: "#f5a524"
    status-critical: "#ff6b70"
    status-lime: "#b3c21d"
    bg-ai: "#2a1f4a"
  static:
    white: "#ffffff"
    black: "#000000"
    nav: "#0a0a0a"
    nav-foreground: "#b5b5b5"
    nav-foreground-soft: "#e3e3e3"
    nav-foreground-quiet: "#a3a3a3"
    nav-foreground-strong: "#ffffff"
    nav-item-hover: "#ffffff12"
    nav-item-active: "#2f2f2f"
    nav-search: "#262626"
    avatar-1: "#1c5bd8"
    avatar-2: "#b5651d"
    avatar-3: "#0d7a6e"
    avatar-4: "#5b3fd6"
    avatar-5: "#c70a24"
    avatar-6: "#6b7a12"
    nav-border: "#ffffff1f"
    overlay: "#000000b5"
    brand-green: "#1a9d4b"
    badge-yellow: "#ffd648"
    brand-yellow-content: "#433200"
  # Roles: the only colors components use.
  role:
    surface-page: "{colors.scale.bg}"
    surface-card: "{colors.scale.bg-surface}"
    surface-subtle: "{colors.scale.bg-surface-secondary}"
    surface-sunken: "{colors.scale.bg-surface-tertiary}"
    surface-hover: "{colors.scale.bg-surface-hover}"
    surface-active: "{colors.scale.bg-surface-active}"
    surface-selected: "{colors.scale.bg-surface-selected}"
    surface-disabled: "{colors.scale.bg-surface-disabled}"
    surface-inverse: "{colors.scale.bg-surface-inverse}"
    surface-critical: "{colors.scale.bg-surface-critical}"
    surface-critical-hover: "{colors.scale.bg-surface-critical-hover}"
    surface-success: "{colors.scale.bg-surface-success}"
    surface-warning: "{colors.scale.bg-surface-warning}"
    surface-info: "{colors.scale.bg-surface-info}"
    surface-caution: "{colors.scale.bg-surface-caution}"
    fill: "{colors.scale.bg-fill}"
    fill-hover: "{colors.scale.bg-fill-hover}"
    fill-active: "{colors.scale.bg-fill-active}"
    fill-secondary: "{colors.scale.bg-fill-secondary}"
    fill-secondary-hover: "{colors.scale.bg-fill-secondary-hover}"
    fill-disabled: "{colors.scale.bg-fill-disabled}"
    fill-inverse: "{colors.scale.bg-fill-inverse}"
    fill-inverse-hover: "{colors.scale.bg-fill-inverse-hover}"
    fill-critical: "{colors.scale.bg-fill-critical}"
    fill-critical-secondary: "{colors.scale.bg-fill-critical-secondary}"
    fill-success: "{colors.scale.bg-fill-success}"
    fill-warning: "{colors.scale.bg-fill-warning}"
    fill-info: "{colors.scale.bg-fill-info}"
    fill-caution: "{colors.scale.bg-fill-caution}"
    fill-transparent: "{colors.scale.bg-fill-transparent}"
    accent: "{colors.scale.bg-accent}"
    accent-hover: "{colors.scale.bg-accent-hover}"
    accent-active: "{colors.scale.bg-accent-active}"
    highlight: "{colors.scale.bg-highlight}"
    content-primary: "{colors.scale.text}"
    content-secondary: "{colors.scale.text-secondary}"
    content-tertiary: "{colors.scale.text-tertiary}"
    content-disabled: "{colors.scale.text-disabled}"
    content-inverse: "{colors.scale.text-inverse}"
    content-inverse-secondary: "{colors.scale.text-inverse-secondary}"
    content-link: "{colors.scale.text-link}"
    content-link-hover: "{colors.scale.text-link-hover}"
    content-link-active: "{colors.scale.text-link-active}"
    content-critical: "{colors.scale.text-critical}"
    content-critical-secondary: "{colors.scale.text-critical-secondary}"
    content-success: "{colors.scale.text-success}"
    content-success-secondary: "{colors.scale.text-success-secondary}"
    content-warning: "{colors.scale.text-warning}"
    content-warning-secondary: "{colors.scale.text-warning-secondary}"
    content-info: "{colors.scale.text-info}"
    content-info-secondary: "{colors.scale.text-info-secondary}"
    content-caution: "{colors.scale.text-caution}"
    content-caution-secondary: "{colors.scale.text-caution-secondary}"
    content-on-accent: "{colors.scale.text-on-accent}"
    content-brand: "{colors.scale.text-brand}"
    content-brand-on-accent: "{colors.scale.text-brand-on-accent}"
    content-ai: "{colors.scale.text-ai}"
    content-highlight: "{colors.scale.text-highlight}"
    icon: "{colors.scale.icon}"
    icon-secondary: "{colors.scale.icon-secondary}"
    icon-tertiary: "{colors.scale.icon-tertiary}"
    icon-disabled: "{colors.scale.icon-disabled}"
    icon-hover: "{colors.scale.icon-hover}"
    icon-secondary-hover: "{colors.scale.icon-secondary-hover}"
    icon-critical: "{colors.scale.icon-critical}"
    icon-success: "{colors.scale.icon-success}"
    icon-warning: "{colors.scale.icon-warning}"
    icon-info: "{colors.scale.icon-info}"
    icon-brand: "{colors.scale.icon-brand}"
    icon-ai: "{colors.scale.icon-ai}"
    icon-inverse: "{colors.scale.icon-inverse}"
    border: "{colors.scale.border}"
    border-secondary: "{colors.scale.border-secondary}"
    border-tertiary: "{colors.scale.border-tertiary}"
    border-hover: "{colors.scale.border-hover}"
    border-disabled: "{colors.scale.border-disabled}"
    border-focus: "{colors.scale.border-focus}"
    border-highlight: "{colors.scale.border-highlight}"
    border-inverse: "{colors.scale.border-inverse}"
    border-info: "{colors.scale.border-info}"
    border-critical-secondary: "{colors.scale.border-critical-secondary}"
    border-ai-secondary: "{colors.scale.border-ai-secondary}"
    nav-surface: "{colors.static.nav}"
    nav-foreground: "{colors.static.nav-foreground}"
    nav-foreground-strong: "{colors.static.nav-foreground-strong}"
    nav-item-hover: "{colors.static.nav-item-hover}"
    nav-item-active: "{colors.static.nav-item-active}"
    nav-search: "{colors.static.nav-search}"
    nav-border: "{colors.static.nav-border}"
    backdrop: "{colors.static.overlay}"
    border-control: "{colors.scale.border-control}"
    status-success: "{colors.scale.status-success}"
    status-warning: "{colors.scale.status-warning}"
    status-critical: "{colors.scale.status-critical}"
    status-lime: "{colors.scale.status-lime}"
    surface-ai: "{colors.scale.bg-ai}"
    avatar-seed-1: "{colors.static.avatar-1}"
    avatar-seed-2: "{colors.static.avatar-2}"
    avatar-seed-3: "{colors.static.avatar-3}"
    avatar-seed-4: "{colors.static.avatar-4}"
    avatar-seed-5: "{colors.static.avatar-5}"
    avatar-seed-6: "{colors.static.avatar-6}"
    nav-foreground-soft: "{colors.static.nav-foreground-soft}"
    nav-foreground-quiet: "{colors.static.nav-foreground-quiet}"
    brand-green: "{colors.static.brand-green}"
    brand-yellow: "{colors.static.badge-yellow}"
    fill-brand-accent: "{colors.scale.bg-brand-accent}"
    fill-success-accent: "{colors.scale.bg-success-accent}"
    fill-critical-accent: "{colors.scale.bg-critical-accent}"
    fill-caution-accent: "{colors.scale.bg-caution-accent}"
    fill-highlight-accent: "{colors.scale.bg-highlight-accent}"
    fill-ai-accent: "{colors.scale.bg-ai-accent}"
    fill-tertiary: "{colors.scale.bg-fill-tertiary}"
    fill-tertiary-hover: "{colors.scale.bg-fill-tertiary-hover}"
    fill-tertiary-active: "{colors.scale.bg-fill-tertiary-active}"
    content-on-brand-yellow: "{colors.static.brand-yellow-content}"
    inverse-white: "{colors.static.white}"
    inverse-black: "{colors.static.black}"

fonts:
  sans: Inter
  mono: JetBrains Mono

# Type presets measured from the admin. Utilities: text-<name>.
typography:
  display-lg: { fontFamily: sans, fontSize: 29px, lineHeight: 36px, letterSpacing: -0.58px, fontWeight: 600 }
  display-md: { fontFamily: sans, fontSize: 26px, lineHeight: 32px, letterSpacing: -0.52px, fontWeight: 600 }
  display-sm: { fontFamily: sans, fontSize: 22px, lineHeight: 28px, letterSpacing: -0.44px, fontWeight: 600 }
  heading-lg: { fontFamily: sans, fontSize: 15px, lineHeight: 22px, letterSpacing: 0px, fontWeight: 600 }
  heading-md: { fontFamily: sans, fontSize: 13px, lineHeight: 20px, letterSpacing: 0px, fontWeight: 600 }
  heading-sm: { fontFamily: sans, fontSize: 12px, lineHeight: 18px, letterSpacing: 0px, fontWeight: 600 }
  body-lg: { fontFamily: sans, fontSize: 15px, lineHeight: 22px, letterSpacing: 0px, fontWeight: 400 }
  body-md: { fontFamily: sans, fontSize: 13px, lineHeight: 20px, letterSpacing: -0.13px, fontWeight: 400 }
  body-sm: { fontFamily: sans, fontSize: 12px, lineHeight: 18px, letterSpacing: -0.06px, fontWeight: 400 }
  label-md: { fontFamily: sans, fontSize: 13px, lineHeight: 20px, letterSpacing: 0px, fontWeight: 500 }
  label-sm: { fontFamily: sans, fontSize: 12px, lineHeight: 18px, letterSpacing: 0px, fontWeight: 500 }
  button-md: { fontFamily: sans, fontSize: 13px, lineHeight: 20px, letterSpacing: 0px, fontWeight: 500 }
  button-sm: { fontFamily: sans, fontSize: 12px, lineHeight: 16px, letterSpacing: 0px, fontWeight: 500 }
  mono-md: { fontFamily: mono, fontSize: 13px, lineHeight: 20px, letterSpacing: 0px, fontWeight: 400 }
  mono-sm: { fontFamily: mono, fontSize: 12px, lineHeight: 18px, letterSpacing: -0.06px, fontWeight: 400 }

fontWeights:
  regular: 400
  medium: 500
  semibold: 600
  bold: 700

rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  dialog: 24px
  element: 10px
  badge: 8px
  pill: 9999px

spacing:
  base: 4px
  control:
    sm: 28px
    md: 32px
    lg: 40px
    xl: 48px

layout:
  breakpoints: { sm: 490px, md: 768px, lg: 1040px, xl: 1440px }
  container-page: 1400px
  opacity-disabled: 0.5

# Shadows, per mode. Utilities: shadow-<name>.
elevation:
  shadow:
    bevel: { light: "0.0625rem 0 0 0 #00000021 inset, -0.0625rem 0 0 0 #00000021 inset, 0 -0.0625rem 0 0 #0000002b inset, 0 0.0625rem 0 0 #cccccc80 inset", dark: "0 0 0 1px #ffffff14 inset, 0 1px 0 0 #ffffff1a inset" }
    100: { light: "0 0.3125rem 0.3125rem -0.15625rem rgba(0,0,0,.03), 0 0.1875rem 0.1875rem -0.09375rem #00000005, 0 0.125rem 0.125rem -0.0625rem #00000005, 0 0.0625rem 0.0625rem -0.03125rem #00000008, 0 0.03125rem 0.03125rem 0 #0000000a, 0 0 0 0.0625rem #0000000f", dark: "0 0 0 1px #ffffff12, 0 1px 2px 0 #00000040" }
    200: { light: "0 0.5rem 0.625rem -0.3125rem rgba(0,0,0,.08), 0 0.3125rem 0.3125rem -0.15625rem #00000008, 0 0.1875rem 0.1875rem -0.09375rem #00000005, 0 0.125rem 0.125rem -0.0625rem #00000005, 0 0.0625rem 0.0625rem -0.03125rem #00000008, 0 0.03125rem 0.03125rem 0 #0000000a, 0 0 0 0.0625rem #0000000f", dark: "0 0 0 1px #ffffff14, 0 4px 8px -2px #00000059" }
    300: { light: "0 0.5rem 1.5rem -0.5rem #00000047, 0 0.5rem 1rem -0.25rem #0000000d, 0 0.1875rem 0.375rem 0 #0000000d, 0 0.125rem 0.25rem 0 #0000000d, 0 0.0625rem 0.125rem 0 #0000000d, 0 0 0 0.0625rem #0000000f", dark: "0 0 0 1px #ffffff1a, 0 8px 24px -8px #00000073" }
    600: { light: "0 1.5rem 3.5rem -0.75rem #0000003d, 0 1.5rem 1.5rem -0.75rem #0000001f, 0 0.1875rem 0.375rem 0 #0000000d, 0 0.125rem 0.25rem 0 #0000000d, 0 0.0625rem 0.125rem 0 #0000000d, 0 0 0 0.0625rem #00000012", dark: "0 0 0 1px #ffffff1f, 0 24px 56px -12px #00000099" }
    container: { light: "0 0 0.125rem 0 rgba(0,0,0,.24), 0 0.125rem 0.75rem 0 #00000005, 0 0.25rem 1rem 0 #00000005, 0 0.25rem 3rem 0 #00000005", dark: "0 0 0 1px #ffffff14, 0 2px 12px 0 #00000040" }
    input: { light: "0 0.125rem 0.1875rem -0.0625rem rgba(0,0,0,.04), 0 0.1875rem 0.25rem -0.09375rem #0000000a, 0 0 0 0.0625rem #00000021", dark: "0 0.125rem 0.1875rem -0.0625rem #00000040, 0 0 0 0.0625rem #ffffff1f" }
    input-focus: { light: "0 0.125rem 0.1875rem -0.0625rem rgba(0,0,0,.04), 0 0.1875rem 0.25rem -0.09375rem #0000000a, 0 0.25rem 0.3125rem -0.125rem #0000000a, 0 0 0 0.0625rem rgba(80,131,240,1), 0 0 0 0.1875rem #3573f60f, 0 0.25rem 1.25rem 0.125rem #3573f60f, inset 0 0 0.5rem 0.0625rem #3573f60d", dark: "0 0 0 0.0625rem #7aa7ff, 0 0 0 0.1875rem #7aa7ff26, 0 0.25rem 1.25rem 0.125rem #7aa7ff1a" }
    input-critical: { light: "0 0 0 0.0625rem #eb0014, 0 0.25rem 0.3125rem -0.125rem #0000000a, 0 0.1875rem 0.25rem -0.09375rem #0000000a, 0 0.125rem 0.1875rem -0.0625rem #0000000a, inset 0 0 0.5rem 0.0625rem #e03d500d", dark: "0 0 0 0.0625rem #ff5a61, 0 0 0 0.1875rem #ff5a6126" }
    input-critical-focus: { light: "0 0 0.5rem 0.0625rem rgba(255,43,58,.05) inset, 0 0 0 0.1875rem #ff2b3a24, 0 0 0 0.0625rem #ff2b3a, 0 0.25rem 0.3125rem -0.125rem #0000000a, 0 0.1875rem 0.25rem -0.09375rem #0000000a, 0 0.125rem 0.1875rem -0.0625rem #0000000a", dark: "0 0 0 0.0625rem #ff5a61, 0 0 0 0.1875rem #ff5a6133, 0 0 0.5rem 0.0625rem #ff5a611a inset" }
    item-focus: { light: "inset 0 0 0 0.0625rem rgba(80,131,240,1), inset 0 0 0.5rem 0.0625rem #5083f00d, inset 0 0.25rem 1.25rem 0.125rem #5083f00f", dark: "inset 0 0 0 0.0625rem #7aa7ff, inset 0 0 0.5rem 0.0625rem #7aa7ff14" }
    popover: { light: "0 0.125rem 0.125rem -0.0625rem rgba(0,0,0,.06), 0 0.1875rem 0.25rem -0.125rem #0000000f, 0 0.375rem 0.5rem -0.1875rem #0000000f, 0 0.75rem 1rem -0.25rem #0000000f, 0 0 0 0.0625rem #00000014", dark: "0 0 0 1px #ffffff1f, 0 4px 8px -2px #00000059, 0 12px 16px -4px #00000040" }
    dialog: { light: "0 0.125rem 0.1875rem -0.0625rem rgba(0,0,0,.06), 0 0.25rem 0.375rem -0.125rem #0000000f, 0 0.5rem 0.75rem -0.25rem #0000000f, 0 1rem 1.5rem -0.375rem #0000000f, 0 2rem 3rem -0.5rem #0000000f, 0 0 0 0.0625rem #00000014", dark: "0 0 0 1px #ffffff1f, 0 16px 24px -6px #00000059, 0 32px 48px -8px #00000073" }
    toast: { light: "0 0.125rem 0.25rem -0.0625rem #00000014, 0 0.25rem 0.5rem -0.125rem #00000014, 0 0.5rem 1rem -0.25rem #00000014, 0 1rem 2rem -0.5rem #00000014, 0 0 0 0.0625rem #00000014", dark: "0 0 0 1px #ffffff1f, 0 8px 16px -4px #00000059, 0 16px 32px -8px #00000059" }
    save-bar: { light: "0 0 0 0.0625rem #dcdcdc2e, 0 0.0625rem 0.125rem 0 #00000026, 0 0.1875rem 0.375rem -0.1875rem #00000026, 0 1.5rem 3.5rem -0.75rem #000000b8", dark: "0 0 0 1px #ffffff1f, 0 3px 6px -3px #00000059, 0 24px 56px -12px #000000b3" }
    button-primary: { light: "0 0.0625rem 0.03125rem -0.03125rem #00000021, 0 0.0625rem 0.125rem -0.03125rem #00000021, 0 0.25rem 0.375rem -0.125rem #00000021, 0 0.125rem 0.1875rem -0.09375rem #00000021, inset 0 0 0.25rem 0.0625rem #101010, inset 0 0 0.25rem 0.125rem #ffffff1a, inset 0 0 0.75rem -0.375rem #ffffffbf", dark: "0 0 0 1px #ffffff26 inset, 0 1px 2px 0 #00000040" }
    button-hover: { light: "0 0.0625rem 0 0 #ebebeb inset, -0.0625rem 0 0 0 #ebebeb inset, 0.0625rem 0 0 0 #ebebeb inset, 0 -0.0625rem 0 0 #cccccc inset", dark: "0 1px 0 0 #ffffff1a inset, -1px 0 0 0 #ffffff1a inset, 1px 0 0 0 #ffffff1a inset, 0 -1px 0 0 #ffffff26 inset" }
    nav-selected: { light: "0 1px 0 0 #ffffff14 inset, 0 0 0 1px #ffffff0d inset", dark: "0 1px 0 0 #ffffff14 inset, 0 0 0 1px #ffffff0d inset" }

motion:
  primitive:
    motion-duration-0: 0ms
    motion-duration-50: 50ms
    motion-duration-100: 100ms
    motion-duration-150: 150ms
    motion-duration-200: 200ms
    motion-duration-250: 250ms
    motion-duration-300: 300ms
    motion-duration-350: 350ms
    motion-duration-400: 400ms
    motion-duration-500: 500ms
    motion-ease: "cubic-bezier(.25, .1, .25, 1)"
    motion-ease-in: "cubic-bezier(.42, 0, 1, 1)"
    motion-ease-out: "cubic-bezier(.19, .91, .38, 1)"
    motion-ease-in-out: "cubic-bezier(.42, 0, .58, 1)"
    motion-ease-emphasized: "cubic-bezier(.2, .8, 0, 1)"
  semantic:
    motion-fast: var(--motion-duration-100)
    motion-base: var(--motion-duration-150)
    motion-moderate: var(--motion-duration-200)
    motion-slow: var(--motion-duration-250)
    motion-slower: var(--motion-duration-350)
    motion-feedback: var(--motion-duration-400)
    motion-enter: var(--motion-duration-200)
    motion-exit: var(--motion-duration-150)
    motion-spring: "cubic-bezier(.34, 1.56, .64, 1)"
  reduced:
    motion-enter: 0ms
    motion-exit: 0ms
    motion-fast: 0ms
    motion-base: 0ms
    motion-moderate: 0ms
    motion-slow: 0ms
    motion-slower: 0ms
    motion-feedback: 0ms
---

# Polaris Admin — design system

Unofficial, for study. Not affiliated with or endorsed by Shopify. "Shopify", "Polaris" and the Shopify logo are trademarks of Shopify Inc.

This file is the single source of truth. Every color, type preset, radius, shadow, height and motion value below was measured from the live Shopify admin (store `akhm2z-0k`, locale `en-ID`) in the browser: computed CSS custom properties for `--p-*` tokens, and computed styles on rendered elements.

## How to work here

- **Tokens:** edit the front matter above, then run `bun run ds:theme`. Never edit `*.generated.*`; the validator fails if they drift.
- **Components:** use only role colors (`bg-surface-card`, `text-content-secondary`, `ring-border-default`…), type presets (`text-body-md`), radius (`rounded-sm`), shadows (`shadow-100`) and control heights (`h-control-md`). No hex values, no off-scale pixels.
- **A component** ships as `<name>.tsx` + `<name>.meta.ts` + at least one cell in `apps/docs/src/app/_showcase/sections/`. The validator checks all three.
- **Screens** (`apps/docs/src/app/patterns/*`) compose package components. They may pass layout classes (grid, flex, gap, width) and nothing that restyles a component.
- **Before committing:** `bun run typecheck`, `bun run lint`, `bun run ds:validate`.

## Foundations

| Foundation | Where it comes from |
| --- | --- |
| Color | Live `--p-color-*` tokens (light) with hand-tuned dark twins. Primitives → roles → Tailwind utilities. |
| Type | `ShopifyInter` stack, base 13px / 20px, tracking −0.01em at body sizes; display sizes tighten to −0.02em. |
| Shape | 4 / 8 / 12 / 16 / 20 / 24 px steps; controls sit on `rounded-sm` (8px), filled inputs on `rounded-md` (12px). |
| Elevation | Polaris shadows 100 / 200 / 300 / 600 plus `container`, `input`, `input-focus`, `item-focus`, `popover`, `dialog`, `toast`, `save-bar`. |
| Motion | 100–350 ms, emphasized ease-out `cubic-bezier(.2,.8,0,1)`; everything is interruptible and reduced motion zeroes enter/exit. |

## Component rules

1. **One default action per view.** Only one `variant="primary"` button in a view; secondary actions use `variant="secondary"` or `variant="tertiary"`.
2. **Buttons are pills** (`rounded-pill`), 32px tall (`size="md"`), label 13/500. Primary is near-black (`bg-accent`) with white text; secondary is white with a bevel ring; tertiary is text-only.
3. **Inputs are 32px**, white, `rounded-sm` (8px), ringed with `shadow-input`; focus uses `shadow-input-focus`; errors use `shadow-input-critical`.
4. **Cards** are `surface-card` with `rounded-lg` inside the app frame and `rounded-xl` for the standalone form/card container (see `Card` `radius` prop), `shadow-container` / `shadow-100` and no hard border.
5. **Sidebar navigation is dark** (`nav-surface`) in both themes, 220px expanded / 60px condensed, items 28px tall, 8px radius, active item uses `nav-item-active` with white text.
6. **The app frame is a dark canvas with a white (dark: `#1a1a1a`) rounded surface** inset 4px from the viewport, radius 16px.

See each component's `.meta.ts` for when not to use it and what to use instead.
