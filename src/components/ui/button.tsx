import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-callout font-medium transition-all duration-200 ease-out focus-ring disabled:pointer-events-none disabled:opacity-40 btn-apple",
  {
    variants: {
      variant: {
        default: "bg-primary-600 text-text-inverse hover:bg-primary-700 active:bg-primary-800 shadow-supportive hover:shadow-lg transform hover:scale-105",
        destructive: "bg-error-600 text-text-inverse hover:bg-error-700 active:bg-error-800 shadow-medium hover:shadow-lg transform hover:scale-105",
        outline: "border-2 border-primary-300 bg-background-tertiary text-primary-700 hover:bg-primary-50 hover:border-primary-400 hover:text-primary-800 active:bg-primary-100 hover:shadow-md transform hover:scale-105",
        secondary: "bg-accent-600 text-text-inverse hover:bg-accent-700 active:bg-accent-800 shadow-warm hover:shadow-lg transform hover:scale-105",
        ghost: "bg-transparent text-primary-700 hover:bg-primary-50 hover:text-primary-800 active:bg-primary-100 hover:shadow-sm",
        link: "bg-transparent text-primary-600 hover:text-primary-700 active:text-primary-800 underline-offset-4 hover:underline",
        success: "bg-success-600 text-text-inverse hover:bg-success-700 active:bg-success-800 shadow-medium hover:shadow-lg transform hover:scale-105",
        warning: "bg-warning-600 text-text-inverse hover:bg-warning-700 active:bg-warning-800 shadow-warm hover:shadow-lg transform hover:scale-105",
        purple: "bg-purple-600 text-text-inverse hover:bg-purple-700 active:bg-purple-800 shadow-medium hover:shadow-lg transform hover:scale-105",
        pink: "bg-pink-600 text-text-inverse hover:bg-pink-700 active:bg-pink-800 shadow-medium hover:shadow-lg transform hover:scale-105",
        teal: "bg-teal-600 text-text-inverse hover:bg-teal-700 active:bg-teal-800 shadow-medium hover:shadow-lg transform hover:scale-105",
        indigo: "bg-indigo-600 text-text-inverse hover:bg-indigo-700 active:bg-indigo-800 shadow-medium hover:shadow-lg transform hover:scale-105",
        gradient: "bg-gradient-to-r from-primary-600 to-purple-600 text-text-inverse hover:from-primary-700 hover:to-purple-700 shadow-supportive hover:shadow-xl transform hover:scale-105",
      },
      size: {
        sm: "h-8 px-3 text-footnote",
        default: "h-11 px-4 py-2",
        lg: "h-12 px-6 text-headline",
        xl: "h-14 px-8 text-title-3",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? "span" : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
