import type { ComponentMeta } from "./meta.types";

export const inputMeta = {
  component: "Input",
  whenNotToUse: [
    {
      when: "Multi-line text",
      why: "Use Textarea so Enter and resizing behave natively.",
      instead: "<Textarea>",
    },
    {
      when: "Choosing from a fixed list",
      why: "Use Select; typing into an Input would not validate the option.",
      instead: "<Select>",
    },
  ],
  aliases: ["text field", "TextField"],
  example: "<Input label=\"Product title\" defaultValue=\"Linen shirt\" />",
  motion: ["field-focus"],
} satisfies ComponentMeta;
