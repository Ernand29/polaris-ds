import type { ComponentMeta } from "./meta.types";

export const gaugeMeta = {
  component: "Gauge",
  whenNotToUse: [
    {
      when: "A precise number the merchant must act on",
      why: "Show the number as text; gauges are for at-a-glance health.",
      instead: "plain text",
    },
  ],
  aliases: ["meter"],
  example: "<Gauge value={72} label=\"Store health\" />",
} satisfies ComponentMeta;
