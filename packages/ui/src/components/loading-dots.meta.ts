import type { ComponentMeta } from "./meta.types";

export const loadingdotsMeta = {
  component: "LoadingDots",
  whenNotToUse: [
    {
      when: "Long jobs with progress",
      why: "Use Progress so merchants see how far along the job is.",
      instead: "<Progress>",
    },
  ],
  aliases: ["typing indicator"],
  example: "<LoadingDots />",
  motion: ["fade"],
} satisfies ComponentMeta;
