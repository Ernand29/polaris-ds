import type { ComponentMeta } from "./meta.types";

export const skeletonMeta = {
  component: "Skeleton",
  whenNotToUse: [
    {
      when: "Spinners inside buttons",
      why: "Use Button loading so width stays stable.",
      instead: "<Button loading>",
    },
  ],
  aliases: ["placeholder", "shimmer"],
  example: "<Skeleton className=\"h-4 w-40\" />",
  motion: ["shimmer"],
} satisfies ComponentMeta;
