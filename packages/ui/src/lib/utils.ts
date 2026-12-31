import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { colorRoles, typography, radii, shadows } from "./design-tokens.generated";

// Teach tailwind-merge the design-system vocabularies so text-<size> and text-<color> never cancel each other.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: [...colorRoles],
      text: Object.keys(typography),
      radius: Object.keys(radii),
      shadow: Object.keys(shadows),
    },
  },
});

/** Merge Tailwind classes; later classes win for the same property. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Layout-only class names a screen may pass to any component. */
export const LAYOUT_CLASSES = [
  "m*", "-m*", "w-*", "min-w-*", "max-w-*", "flex-*", "grow*", "shrink*", "basis-*", "self-*", "justify-self-*", "col-*", "row-*", "order-*",
] as const;
