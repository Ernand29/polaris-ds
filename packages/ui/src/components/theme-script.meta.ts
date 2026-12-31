import type { ComponentMeta } from "./meta.types";

export const themescriptMeta = {
  component: "ThemeScript",
  whenNotToUse: [
    {
      when: "Inside a client component body",
      why: "Render it once in <head> so the theme applies before paint.",
      instead: "root layout only",
    },
  ],
  aliases: ["theme init"],
  example: "<ThemeScript />",
} satisfies ComponentMeta;
