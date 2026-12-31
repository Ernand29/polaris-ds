import type { ComponentMeta } from "./meta.types";

export const bannerMeta = {
  component: "Banner",
  whenNotToUse: [
    {
      when: "A short inline hint under a field",
      why: "Use Note so the page is not dominated by colour.",
      instead: "<Note>",
    },
  ],
  aliases: ["alert", "callout"],
  example: "<Banner tone=\"warning\" title=\"Selling locked\">Subscribe to start selling.</Banner>",
} satisfies ComponentMeta;
