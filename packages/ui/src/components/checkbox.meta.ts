import type { ComponentMeta } from "./meta.types";

export const checkboxMeta = {
  component: "Checkbox",
  whenNotToUse: [
    {
      when: "An immediate on/off setting",
      why: "A Switch communicates instant effect better.",
      instead: "<Switch>",
    },
    {
      when: "One choice among several",
      why: "Use RadioGroup so only one can be selected.",
      instead: "<RadioGroup>",
    },
  ],
  aliases: ["tick box"],
  example: "<Checkbox label=\"Charge tax\" defaultChecked />",
  motion: ["checkbox-mark"],
} satisfies ComponentMeta;
