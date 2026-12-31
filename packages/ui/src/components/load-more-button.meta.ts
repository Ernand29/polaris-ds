import type { ComponentMeta } from "./meta.types";

export const loadmorebuttonMeta = {
  component: "LoadMoreButton",
  whenNotToUse: [
    {
      when: "Small lists that fit on one page",
      why: "Render the whole list; don't add pagination chrome.",
      instead: "plain list",
    },
    {
      when: "Switching numbered pages",
      why: "Use Pagination for page-based navigation.",
      instead: "<Pagination>",
    },
  ],
  aliases: ["infinite scroll footer"],
  example: "<LoadMoreButton loading={false} onClick={loadNext} />",
} satisfies ComponentMeta;
