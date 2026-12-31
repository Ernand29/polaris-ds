import type { ComponentMeta } from "./meta.types";

export const scrollerMeta = {
  component: "Scroller",
  whenNotToUse: [
    {
      when: "The whole page",
      why: "Let the page scroll; Scroller is for bounded inner panes.",
      instead: "page scroll",
    },
  ],
  aliases: ["scroll area", "overflow box"],
  example: "<Scroller>\u2026</Scroller>",
} satisfies ComponentMeta;
