import type { ComponentMeta } from "./meta.types";

export const themeScopeMeta = {
  component: "ThemeScope",
  whenNotToUse: [
    {
      when: "Dark tokens or a dark preview pane",
      why: "Shopify Admin has one light theme; there is no dark variant to preview.",
      instead: "Use the light surface and content role tokens directly.",
    },
  ],
  aliases: ["force light tokens"],
  example: "<ThemeScope>…</ThemeScope>",
} satisfies ComponentMeta;
