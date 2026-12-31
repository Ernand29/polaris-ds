import type { ComponentMeta } from "./meta.types";

export const tooltipMeta = {
  component: "Tooltip",
  whenNotToUse: [
    {
      when: "Information needed to complete the task",
      why: "Show it inline with Note or help text; tooltips are hover-only.",
      instead: "<Note>",
    },
    {
      when: "Touch-only screens",
      why: "There is no hover; use a visible label.",
      instead: "visible label",
    },
  ],
  aliases: ["hint", "hover label"],
  example: "<Tooltip content=\"Copy to clipboard\"><Button>Copy</Button></Tooltip>",
  motion: ["popup"],
} satisfies ComponentMeta;
