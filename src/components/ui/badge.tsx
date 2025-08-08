import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-caption font-medium transition-all duration-200 ease-out",
  {
    variants: {
      variant: {
        default: "bg-primary-500 text-white",
        secondary: "bg-neutral-100 text-neutral-800",
        success: "bg-success-500 text-white",
        warning: "bg-warning-500 text-white",
        error: "bg-error-500 text-white",
        purple: "bg-purple-500 text-white",
        pink: "bg-pink-500 text-white",
        teal: "bg-teal-500 text-white",
        indigo: "bg-indigo-500 text-white",
        outline: "border border-neutral-300 bg-white text-neutral-800",
        ghost: "bg-neutral-50 text-neutral-700",
      },
      size: {
        sm: "px-2 py-0.5 text-caption-2",
        default: "px-3 py-1 text-caption",
        lg: "px-4 py-1.5 text-footnote",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
