import type { ComponentMeta } from "./meta.types";

export const destructiveactionmodalMeta = {
  component: "DestructiveActionModal",
  whenNotToUse: [
    {
      when: "Reversible archive actions",
      why: "Use Modal with a secondary confirm button.",
      instead: "<Modal>",
    },
    {
      when: "Deleting a store or staff account",
      why: "Use DestructiveConfirmationInput inside the modal so a typo cannot delete data.",
      instead: "<DestructiveConfirmationInput>",
    },
  ],
  aliases: ["confirm delete"],
  example: "<DestructiveActionModal open={open} onOpenChange={setOpen} title=\"Delete product?\" />",
  motion: ["popup", "backdrop"],
} satisfies ComponentMeta;
