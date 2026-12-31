import type { ComponentMeta } from "./meta.types";

export const sliderMeta = {
  component: "Slider",
  whenNotToUse: [
    {
      when: "Exact numeric values",
      why: "Use Input type=number; sliders are imprecise.",
      instead: "<Input>",
    },
  ],
  aliases: ["range"],
  example: "<Slider label=\"Progress\" defaultValue={65} />",
} satisfies ComponentMeta;
