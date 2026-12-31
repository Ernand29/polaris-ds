import type { ComponentMeta } from "./meta.types";

export const spinnerMeta = {
  component: "Spinner",
  whenNotToUse: [
    {
      when: "A button loading state",
      why: "Use Button loading.",
      instead: "<Button loading>",
    },
  ],
  aliases: ["loader"],
  example: "<Spinner />",
  motion: ["spinner"],
} satisfies ComponentMeta;
