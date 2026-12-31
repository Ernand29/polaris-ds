import type { ComponentMeta } from "./meta.types";

export const avatargroupMeta = {
  component: "AvatarGroup",
  whenNotToUse: [
    {
      when: "Showing one person",
      why: "Use a single Avatar.",
      instead: "<Avatar>",
    },
  ],
  aliases: ["collaborators", "faces"],
  example: "<AvatarGroup people={[{ name: \"Store owner\" }, { name: \"My Store\" }]} />",
} satisfies ComponentMeta;
