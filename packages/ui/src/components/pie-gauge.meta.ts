import type { ComponentMeta } from "./meta.types";

export const piegaugeMeta = {
  component: "PieGauge",
  whenNotToUse: [
    {
      when: "More than one metric",
      why: "Show each metric in its own DescriptionList row.",
      instead: "<DescriptionList>",
    },
  ],
  aliases: ["donut"],
  example: "<PieGauge value={40} label=\"Profile completeness\" />",
} satisfies ComponentMeta;
