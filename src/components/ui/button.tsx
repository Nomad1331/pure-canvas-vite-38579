import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-black ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow-lg",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-br from-primary via-terracotta to-terracotta-dark text-primary-foreground hover:scale-110 hover:rotate-1 hover:shadow-2xl hover:shadow-primary/50 active:scale-95 active:rotate-0 transform font-black",
        destructive: "bg-gradient-to-br from-destructive via-red-600 to-red-700 text-destructive-foreground hover:scale-110 hover:-rotate-1 hover:shadow-2xl hover:shadow-destructive/50 active:scale-95 active:rotate-0",
        outline: "border-3 border-primary/50 bg-gradient-to-br from-card to-background backdrop-blur-sm hover:bg-gradient-to-tl hover:from-primary/20 hover:to-accent/20 hover:border-primary hover:scale-105 hover:shadow-xl active:scale-95",
        secondary: "bg-gradient-to-br from-espresso via-secondary to-espresso text-secondary-foreground hover:scale-110 hover:rotate-1 hover:shadow-2xl hover:shadow-amber-500/40 active:scale-95 active:rotate-0",
        ghost: "hover:bg-gradient-to-r hover:from-primary/15 hover:to-accent/15 hover:scale-105 hover:shadow-md",
        link: "text-primary underline-offset-4 hover:underline hover:brightness-125 hover:scale-105",
        fun: "bg-gradient-to-br from-accent via-sage-green to-accent/80 text-accent-foreground hover:scale-110 hover:-rotate-1 hover:shadow-2xl hover:shadow-accent/50 active:scale-95 active:rotate-0",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
