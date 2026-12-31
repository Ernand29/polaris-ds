import type { ComponentMeta } from "./meta.types";

export const jsonviewMeta = {
  component: "JsonView",
  whenNotToUse: [
    {
      when: "Editable JSON",
      why: "Use Textarea with monospace and validation.",
      instead: "<Textarea>",
    },
  ],
  aliases: ["json tree", "payload"],
  example: "<JsonView data={{ id: 1001, status: \"paid\" }} />",
} satisfies ComponentMeta;
