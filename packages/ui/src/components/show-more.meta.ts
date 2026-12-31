import type { ComponentMeta } from "./meta.types";

export const showmoreMeta = {
  component: "ShowMore",
  whenNotToUse: [
    {
      when: "Structured content lists",
      why: "Use Collapse for sections, not text truncation.",
      instead: "<Collapse>",
    },
  ],
  aliases: ["clamp", "read more"],
  example: "<ShowMore text=\"A title, a price, and a photo is enough to start selling. Add detail later.\" limit={40} />",
} satisfies ComponentMeta;
