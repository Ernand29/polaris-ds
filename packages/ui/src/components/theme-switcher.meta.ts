import type { ComponentMeta } from "./meta.types";

export const themeswitcherMeta = {
  component: "ThemeSwitcher",
  whenNotToUse: [
    {
      when: "Inside forms or cards",
      why: "Place it in the app header; it is chrome, not content.",
      instead: "app header",
    },
  ],
  aliases: ["dark mode toggle"],
  example: "<ThemeSwitcher />",
} satisfies ComponentMeta;
