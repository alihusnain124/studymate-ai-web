import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap outline-none transition-colors duration-150 select-none disabled:pointer-events-none disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Solid ink — the one strong action on a screen.
        default: "bg-primary text-primary-foreground hover:opacity-88",
        accent: "bg-accent text-accent-foreground hover:opacity-90",
        outline: "border border-border-strong bg-transparent hover:bg-secondary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-border",
        ghost: "text-muted-foreground hover:bg-secondary hover:text-foreground",
        link: "text-accent underline-offset-4 hover:underline",
        destructive: "bg-destructive text-destructive-foreground hover:opacity-90",
      },
      size: {
        default: "h-9.5 px-4 text-[13.5px] has-[>svg]:px-3.5",
        sm: "h-8 px-3 text-xs has-[>svg]:px-2.5",
        lg: "h-11 px-5 text-sm has-[>svg]:px-4.5",
        icon: "size-9.5",
        "icon-sm": "size-8 rounded-md",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
