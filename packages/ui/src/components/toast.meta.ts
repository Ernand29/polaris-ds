import type { ComponentMeta } from "./meta.types";

export const toastMeta = {
  component: "toast",
  whenNotToUse: [
    {
      when: "Errors that must stay on screen",
      why: "Use Banner or ErrorCard; toasts disappear.",
      instead: "<Banner tone='critical'>",
    },
  ],
  aliases: ["snackbar"],
  example: "toast.success(\"Product saved\")",
  motion: ["toast"],
} satisfies ComponentMeta;
