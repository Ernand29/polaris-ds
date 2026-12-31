import type { ComponentMeta } from "./meta.types";

export const statusdotMeta = {
  component: "StatusDot",
  whenNotToUse: [
    {
      when: "Many statuses that need colours with text",
      why: "Use Badge; dot colour alone is not accessible.",
      instead: "<Badge>",
    },
  ],
  aliases: ["status pip", "online dot"],
  example: "<StatusDot tone=\"active\">Active</StatusDot>",
} satisfies ComponentMeta;
