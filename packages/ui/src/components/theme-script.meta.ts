import type { ComponentMeta } from "./meta.types";

export const themeScriptMeta = {
  component: "ThemeScript",
  whenNotToUse: [
    {
      when: "A theme toggle or dark mode",
      why: "Shopify Admin has a single light theme, so there is nothing to switch.",
      instead: "Nothing — keep <ThemeScript /> once in <head>.",
    },
  ],
  aliases: ["theme init", "prevent theme flash"],
  example: "<ThemeScript />",
} satisfies ComponentMeta;
