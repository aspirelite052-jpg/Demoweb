import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-heading text-sm font-semibold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.99]",
  {
    variants: {
      variant: {
        default:
          "rounded-industrial bg-accent text-accent-foreground shadow-industrial hover:bg-accent-hover",
        cta: "rounded-industrial bg-accent px-8 text-accent-foreground shadow-industrial-lg hover:bg-accent-hover",
        secondary:
          "rounded-industrial border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        outline:
          "rounded-industrial border border-steel-300 bg-surface text-primary hover:border-steel-400 hover:bg-steel-50",
        ghost:
          "rounded-industrial text-primary hover:bg-steel-100",
        link: "text-accent underline-offset-4 hover:underline",
        "hero-outline":
          "rounded-industrial border-2 border-steel-400/80 bg-transparent text-primary-foreground hover:border-steel-300 hover:bg-white/10",
      },
      size: {
        default: "h-11 min-h-[44px] px-6",
        sm: "h-10 min-h-[44px] rounded-industrial px-4 text-xs",
        lg: "h-[52px] min-h-[48px] px-8 text-[15px]",
        xl: "h-14 min-h-[52px] px-10 text-base",
        icon: "h-11 w-11 min-h-[44px] min-w-[44px]",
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
    const Comp = asChild ? Slot : "button";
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
