import type { ComponentMeta } from "./meta.types";

export const toasterMeta = {
  component: "Toaster",
  whenNotToUse: [
    {
      when: "More than once per app",
      why: "Mount a single Toaster in the root layout.",
      instead: "root layout only",
    },
  ],
  aliases: ["toast host"],
  example: "<Toaster />",
} satisfies ComponentMeta;
