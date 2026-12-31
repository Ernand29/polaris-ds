export type ComponentMeta = {
  /** Exported component name, as written at call sites. */
  component: string;
  /** Real misuse to avoid, each with the reason and the replacement. */
  whenNotToUse: { when: string; why: string; instead: string }[];
  /** Other names people use for it, so search finds it. */
  aliases?: string[];
  /** Raw HTML elements this component replaces at call sites. */
  replaces?: string[];
  /** Canonical call. */
  example: string;
  /** Motion recipes this component uses (see motion/motion.css). */
  motion?: string[];
};
