import type { ComponentMeta } from "./meta.types";

export const choiceboxMeta = {
  component: "Choicebox",
  whenNotToUse: [
    {
      when: "A simple yes/no setting",
      why: "Use Checkbox or Switch.",
      instead: "<Switch>",
    },
  ],
  aliases: ["choice cards", "radio cards"],
  example: "<Choicebox name=\"channel\" options={[{ value: \"online\", title: \"Online Store\", description: \"Sell on your branded website\" }]} />",
} satisfies ComponentMeta;
