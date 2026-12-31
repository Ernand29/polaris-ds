import type { ComponentMeta } from "./meta.types";

export const badgeMeta = {
  component: "Badge",
  whenNotToUse: [
    {
      when: "A full status message with context",
      why: "Use Banner or StatusDot with a label.",
      instead: "<Banner>",
    },
  ],
  aliases: ["tag", "pill", "status chip"],
  example: "<Badge tone=\"success\">Paid</Badge>",
} satisfies ComponentMeta;
