import * as React from "react";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-bold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest",
  {
    variants: {
      variant: {
        default:
          "bg-white/90 backdrop-blur-sm border-slate-200 border-2 border-b-4 active:border-b-2 hover:bg-white text-[#58cc02]",

        outline:
          "border-2 border-slate-200 bg-transparent hover:bg-slate-100/50 text-slate-900",

        locked:
          "bg-neutral-200 text-primary-foreground hover:bg-neutral-200/90 border-neutral-400 border-b-4 active:border-b-0",

        primary:
          "bg-theme-primary text-white hover:bg-theme-primary-dark border-theme-primary-dark border-b-4 active:border-b-0 shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-0.5",

        primaryOutline:
          "bg-transparent text-theme-primary hover:bg-theme-primary/10 border-theme-primary border-2 shadow-[0_0_10px_rgba(37,99,235,0.1)]",

        secondary:
          "bg-green-500 text-white hover:bg-green-600 border-green-700 border-b-4 active:border-b-0 shadow-[0_4px_14px_0_rgba(34,197,94,0.39)] hover:shadow-[0_6px_20px_rgba(34,197,94,0.23)] hover:-translate-y-0.5",

        secondaryOutline:
          "bg-transparent text-green-500 hover:bg-green-500/10 border-green-500 border-2",

        danger:
          "bg-rose-500 text-primary-foreground hover:bg-rose-500/90 border-rose-600 border-b-4 active:border-b-0 shadow-[0_4px_14px_0_rgba(244,63,94,0.39)] hover:shadow-[0_6px_20px_rgba(244,63,94,0.23)]",

        dangerOutline:
          "bg-white text-rose-500 hover:bg-slate-100",

        super:
          "bg-indigo-500 text-primary-foreground hover:bg-indigo-500/90 border-indigo-600 border-b-4 active:border-b-0 shadow-[0_4px_14px_0_rgba(99,102,241,0.39)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.23)]",

        superOutline:
          "bg-white text-indigo-500 hover:bg-slate-100",

        ghost:
          "bg-transparent text-slate-500 border-transparent border-0 hover:bg-slate-100/50 hover:text-slate-900",

        sidebar:
          "bg-transparent text-neutral-600 border-2 border-transparent hover:bg-black/5 hover:border-black/5 transition-all duration-200",

        sidebarOutline:
          "bg-blue-500/10 backdrop-blur-md text-blue-600 border-blue-500/20 border-2 hover:bg-blue-500/20 transition-all duration-200",

        whiteOutline:
          "bg-transparent text-white hover:bg-white/10 border-white border-2 shadow-[0_0_15px_rgba(255,255,255,0.1)]",
      },
      size: {
        default: "h-11 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-12 px-8",
        xl: "h-16 px-12 text-xl font-black",
        icon: "h-10 w-10",

        // custom
        rounded: "rounded-full",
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
