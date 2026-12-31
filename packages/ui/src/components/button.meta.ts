import type { ComponentMeta } from "./meta.types";

export const buttonMeta = {
  component: "Button",
  whenNotToUse: [
    {
      when: "Loading the next page at the end of a list",
      why: "LoadMoreButton spans the list and owns its loading state.",
      instead: "<LoadMoreButton>",
    },
    {
      when: "Choosing one of several related actions",
      why: "That is a menu, not a stack of buttons.",
      instead: "<ActionMenu>",
    },
  ],
  aliases: ["CTA", "action"],
  example: "<Button variant=\"primary\">Add product</Button>",
  motion: ["button-press", "button-loading"],
} satisfies ComponentMeta;
