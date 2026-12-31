import type { ComponentMeta } from "./meta.types";

export const noteMeta = {
  component: "Note",
  whenNotToUse: [
    {
      when: "Blocking errors that need a next step",
      why: "Use Banner or ErrorCard with an action; a Note is for inline, non-blocking status.",
      instead: "<Banner>",
    },
    {
      when: "Toasts or transient confirmations",
      why: "Notes stay in the layout; transient feedback belongs in a toast.",
      instead: "toast()",
    },
  ],
  aliases: ["inline note", "callout", "status note"],
  example: "<Note tone=\"success\" label=\"Published:\">Linen shirt is live on Online Store.</Note>",
} satisfies ComponentMeta;
