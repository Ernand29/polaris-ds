import type { ComponentMeta } from "./meta.types";

export const relativetimeMeta = {
  component: "RelativeTime",
  whenNotToUse: [
    {
      when: "Legal or billing timestamps",
      why: "Use an absolute date; relative time hides the exact moment.",
      instead: "absolute date",
    },
  ],
  aliases: ["ago", "timestamp"],
  example: "<RelativeTime date=\"2026-12-31T16:25:00Z\" now=\"2026-12-31T16:30:00Z\" />",
} satisfies ComponentMeta;
