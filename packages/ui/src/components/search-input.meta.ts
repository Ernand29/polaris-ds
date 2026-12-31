import type { ComponentMeta } from "./meta.types";

export const searchinputMeta = {
  component: "SearchInput",
  whenNotToUse: [
    {
      when: "Collecting a value that is not a search query",
      why: "Use Input; the search icon would mislead.",
      instead: "<Input>",
    },
  ],
  aliases: ["search field", "filter box"],
  example: "<SearchInput placeholder=\"Search and filter results\" shortcut=\"Ctrl K\" />",
  motion: ["field-focus"],
} satisfies ComponentMeta;
