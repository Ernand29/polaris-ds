import type { ComponentMeta } from "./meta.types";

export const pageheaderMeta = {
  component: "PageHeader",
  whenNotToUse: [
    {
      when: "Hero headings on marketing pages",
      why: "Use plain headings; PageHeader is the admin page title row.",
      instead: "heading",
    },
  ],
  aliases: ["page title"],
  example: "<PageHeader icon={<Package />} title=\"Orders\" actions={<Button>Export</Button>} />",
} satisfies ComponentMeta;
