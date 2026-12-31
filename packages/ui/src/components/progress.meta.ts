import type { ComponentMeta } from "./meta.types";

export const progressMeta = {
  component: "Progress",
  whenNotToUse: [
    {
      when: "Unknown duration",
      why: "Use Spinner or LoadingDots.",
      instead: "<Spinner>",
    },
  ],
  aliases: ["progress bar"],
  example: "<Progress value={65} showLabel label=\"Import progress\" />",
} satisfies ComponentMeta;
