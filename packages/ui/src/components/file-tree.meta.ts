import type { ComponentMeta } from "./meta.types";

export const filetreeMeta = {
  component: "FileTree",
  whenNotToUse: [
    {
      when: "Navigation between app pages",
      why: "Use SideNav; a file tree is for nested assets.",
      instead: "<SideNav>",
    },
  ],
  aliases: ["folder tree"],
  example: "<FileTree nodes={[{ name: \"templates\", children: [{ name: \"theme.liquid\" }] }]} />",
} satisfies ComponentMeta;
