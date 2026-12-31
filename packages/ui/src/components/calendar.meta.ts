import type { ComponentMeta } from "./meta.types";

export const calendarMeta = {
  component: "Calendar",
  whenNotToUse: [
    {
      when: "Free-form date entry",
      why: "Use Input type=date when any date is allowed.",
      instead: "<Input>",
    },
  ],
  aliases: ["date picker"],
  example: "<Calendar month=\"December 2026\" />",
} satisfies ComponentMeta;
