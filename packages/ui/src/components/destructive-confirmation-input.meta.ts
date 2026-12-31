import type { ComponentMeta } from "./meta.types";

export const destructiveconfirmationinputMeta = {
  component: "DestructiveConfirmationInput",
  whenNotToUse: [
    {
      when: "Reversible actions",
      why: "A plain DestructiveActionModal is enough.",
      instead: "<DestructiveActionModal>",
    },
  ],
  aliases: ["type to confirm"],
  example: "<DestructiveConfirmationInput confirmText=\"my-store\" />",
} satisfies ComponentMeta;
