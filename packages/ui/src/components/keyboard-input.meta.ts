import type { ComponentMeta } from "./meta.types";

export const keyboardInputMeta = {
  component: "KeyboardInput",
  whenNotToUse: [
    {
      when: "A clickable action",
      why: "A keycap is a hint, not a control; use Button or Toggle.",
      instead: "<Button>",
    },
  ],
  aliases: ["Kbd", "keycap", "shortcut key"],
  example: "<KeyboardInput>⌘K</KeyboardInput>",
} satisfies ComponentMeta;
