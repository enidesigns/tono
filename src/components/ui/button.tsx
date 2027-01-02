// Tono's buttons.
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full font-semibold whitespace-nowrap outline-none transition-[color,background-color,scale] duration-150 select-none active:scale-[.97] motion-reduce:active:scale-100 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        ink: "bg-foreground text-white hover:bg-[#3a3742]",
        outline: "text-foreground shadow-[inset_0_0_0_1.5px_var(--color-foreground)] hover:bg-white",
        white: "bg-white text-foreground shadow-frame hover:bg-[#e9e9ed]",
        quiet: "bg-muted text-foreground shadow-frame hover:bg-[#e6e6eb]",
        dim: "bg-[#3a3742] text-white hover:bg-[#4b4754] focus-visible:ring-white focus-visible:ring-offset-0",
        text: "text-foreground hover:underline underline-offset-4",
      },
      size: {
        hero: "h-15 gap-2.5 px-7 text-[19px] [&_svg]:size-5",
        bar: "h-11 gap-2 px-4.5 text-[15.5px] [&_svg]:size-4.5",
        icon: "size-10 [&_svg]:size-4.5",
        "icon-small": "size-8 [&_svg]:size-4",
        text: "h-8 gap-1.5 rounded-lg text-[15px] [&_svg]:size-4.5",
      },
    },
    defaultVariants: { variant: "ink", size: "bar" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
