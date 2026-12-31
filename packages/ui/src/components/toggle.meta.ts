import type { ComponentMeta } from "./meta.types";

export const toggleMeta = {
  component: "Toggle",
  whenNotToUse: [
    {
      when: "A labelled primary action",
      why: "Use Button; Toggle is for pressed/unpressed formatting or view modes.",
      instead: "<Button>",
    },
  ],
  aliases: ["toolbar toggle"],
  example: "<Toggle aria-label=\"Bold\" pressed><strong>B</strong></Toggle>",
  motion: ["button-press"],
} satisfies ComponentMeta;
