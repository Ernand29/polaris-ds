import type { ComponentMeta } from "./meta.types";

export const cardMeta = {
  component: "Card",
  whenNotToUse: [
    {
      when: "A status message",
      why: "Use Banner or Note; cards contain content, not alerts.",
      instead: "<Banner>",
    },
  ],
  aliases: ["panel", "box"],
  example: "<Card title=\"Business details\">\u2026</Card>",
} satisfies ComponentMeta;
