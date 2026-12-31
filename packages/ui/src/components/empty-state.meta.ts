import type { ComponentMeta } from "./meta.types";

export const emptystateMeta = {
  component: "EmptyState",
  whenNotToUse: [
    {
      when: "A failure that needs a retry",
      why: "Use ErrorCard; EmptyState is for genuinely empty collections.",
      instead: "<ErrorCard>",
    },
  ],
  aliases: ["zero state", "blank state"],
  example: "<EmptyState title=\"Your orders will show here\" action={<Button variant=\"primary\">Subscribe</Button>}>Subscribe to accept payments.</EmptyState>",
} satisfies ComponentMeta;
