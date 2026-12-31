import type { ComponentMeta } from "./meta.types";

export const dotsmenuMeta = {
  component: "DotsMenu",
  whenNotToUse: [
    {
      when: "A primary action",
      why: "Use Button; the ellipsis hides actions by design.",
      instead: "<Button>",
    },
  ],
  aliases: ["overflow menu", "kebab"],
  example: "<DotsMenu items={[{ label: \"Edit\" }, { label: \"Delete\", danger: true }]} />",
  motion: ["popup"],
} satisfies ComponentMeta;
