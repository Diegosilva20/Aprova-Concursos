import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-pill border px-2.5 py-1 text-[12px] leading-[16px] font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-accent-soft text-accent-text-soft",
        secondary: "border-transparent bg-fill-2 text-label-2",
        success: "border-transparent bg-green-soft text-green-text",
        warning: "border-transparent bg-amber-soft text-amber-text-soft",
        destructive: "border-transparent bg-red-soft text-red-text",
        outline: "border-separator bg-card text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
