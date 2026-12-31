import { cva, type VariantProps } from "class-variance-authority";

/** Button recipes kept in a server-safe module so links can use them from server components. */
export const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-pill font-medium outline-none focus-visible:shadow-input-focus disabled:cursor-not-allowed disabled:bg-fill disabled:text-content-disabled disabled:shadow-none",
  {
    variants: {
      variant: {
        primary: "bg-accent text-content-on-accent shadow-[0_1px_2px_0_rgba(0,0,0,0.12)] hover:bg-accent-hover active:bg-accent-active",
        secondary: "bg-surface-card text-content-primary shadow-bevel hover:bg-surface-hover",
        tertiary: "bg-transparent text-content-primary hover:bg-surface-hover",
        critical: "bg-surface-critical text-content-critical-secondary hover:bg-surface-critical-hover",
      },
      size: {
        sm: "h-control-sm px-2.5 text-button-sm",
        md: "h-control-md px-3.5 text-button-md",
        lg: "h-control-lg px-4 text-button-md",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
