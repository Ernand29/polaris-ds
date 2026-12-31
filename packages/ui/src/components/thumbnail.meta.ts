import type { ComponentMeta } from "./meta.types";

export const thumbnailMeta = {
  component: "Thumbnail",
  whenNotToUse: [
    {
      when: "Illustrations that carry meaning",
      why: "Use an illustration or PolarisIcon; Thumbnail is for product media.",
      instead: "<PolarisIcon>",
    },
  ],
  aliases: ["product image"],
  example: "<Thumbnail alt=\"Linen shirt\" />",
} satisfies ComponentMeta;
