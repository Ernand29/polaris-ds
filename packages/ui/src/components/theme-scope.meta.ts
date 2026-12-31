import type { ComponentMeta } from "./meta.types";

export const themescopeMeta = {
  component: "ThemeScope",
  whenNotToUse: [
    {
      when: "App-wide theming",
      why: "Use ThemeScript and the dark class on <html>.",
      instead: "<ThemeScript>",
    },
  ],
  aliases: ["dark scope", "light scope"],
  example: "<ThemeScope mode=\"dark\">\u2026</ThemeScope>",
} satisfies ComponentMeta;
