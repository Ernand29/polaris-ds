import type { ComponentMeta } from "./meta.types";

export const splitbuttonMeta = {
  component: "SplitButton",
  whenNotToUse: [
    {
      when: "A single action with no alternatives",
      why: "A plain primary Button is clearer.",
      instead: "<Button variant='primary'>",
    },
  ],
  aliases: ["dropdown button"],
  example: "<SplitButton label=\"Save\" actions={[{ label: \"Save and duplicate\" }]} />",
  motion: ["button-press", "dropdown"],
} satisfies ComponentMeta;
