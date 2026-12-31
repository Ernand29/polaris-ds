import type { ComponentMeta } from "./meta.types";

export const feedbackMeta = {
  component: "Feedback",
  whenNotToUse: [
    {
      when: "Page-level errors",
      why: "Use ErrorCard or Banner with a recovery action.",
      instead: "<ErrorCard>",
    },
  ],
  aliases: ["inline status"],
  example: "<Feedback state=\"loading\">Saving\u2026</Feedback>",
} satisfies ComponentMeta;
