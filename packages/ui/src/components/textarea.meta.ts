import type { ComponentMeta } from "./meta.types";

export const textareaMeta = {
  component: "Textarea",
  whenNotToUse: [
    {
      when: "A single short value",
      why: "Use Input; Textarea is for multi-line copy.",
      instead: "<Input>",
    },
  ],
  aliases: ["multiline field"],
  example: "<Textarea label=\"Description\" placeholder=\"Add a product description\" />",
  motion: ["field-focus"],
} satisfies ComponentMeta;
