import type { ComponentMeta } from "./meta.types";

export const paginationMeta = {
  component: "Pagination",
  whenNotToUse: [
    {
      when: "Short lists",
      why: "Render everything; pagination adds noise.",
      instead: "plain list",
    },
    {
      when: "Append-only results",
      why: "Use LoadMoreButton.",
      instead: "<LoadMoreButton>",
    },
  ],
  aliases: ["pager", "page numbers"],
  example: "<Pagination page={1} totalPages={4} />",
} satisfies ComponentMeta;
