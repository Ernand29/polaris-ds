import type { ComponentMeta } from "./meta.types";

export const switchMeta = {
  component: "Switch",
  whenNotToUse: [
    {
      when: "A choice that needs a Save button to apply",
      why: "Use Checkbox when changes are staged.",
      instead: "<Checkbox>",
    },
  ],
  aliases: ["toggle switch"],
  example: "<Switch label=\"Track quantity\" defaultChecked />",
  motion: ["switch-thumb"],
} satisfies ComponentMeta;
