import type { ComponentMeta } from "./meta.types";

export const modalMeta = {
  component: "Modal",
  whenNotToUse: [
    {
      when: "A destructive confirmation",
      why: "Use DestructiveActionModal which adds the consequence copy.",
      instead: "<DestructiveActionModal>",
    },
    {
      when: "Side editing tasks",
      why: "Use Drawer so the underlying page stays visible.",
      instead: "<Drawer>",
    },
  ],
  aliases: ["dialog", "popup"],
  example: "<Modal open onOpenChange={setOpen} title=\"Add variant\" footer={<Button variant=\"primary\">Add</Button>}>\u2026</Modal>",
  motion: ["popup", "backdrop"],
} satisfies ComponentMeta;
