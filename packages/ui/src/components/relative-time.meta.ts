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
  example: "<RelativeTime date={new Date(Date.now() - 5 * 60000)} />",
} satisfies ComponentMeta;
