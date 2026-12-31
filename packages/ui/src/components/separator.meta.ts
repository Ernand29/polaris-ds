import type { ComponentMeta } from "./meta.types";

export const separatorMeta = {
  component: "Separator",
  whenNotToUse: [
    {
      when: "Spacing only",
      why: "Use a gap utility; separators express grouping.",
      instead: "gap",
    },
  ],
  aliases: ["divider", "hr"],
  example: "<Separator />",
} satisfies ComponentMeta;
