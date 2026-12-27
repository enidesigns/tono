// A text box that wraps long words and grows taller with them, so nothing scrolls out of sight.
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface GrowingFieldProps extends ComponentProps<"textarea"> {
  value: string;
}

/** An invisible copy of the text sits behind the box and sets its height. Works in every browser. */
export function GrowingField({ value, className, ...props }: GrowingFieldProps) {
  const text = cn("col-start-1 row-start-1 min-w-0 whitespace-pre-wrap wrap-anywhere", className);
  return (
    <span className="grid min-w-0">
      <span aria-hidden="true" className={cn(text, "invisible")}>{value || props.placeholder}{"\u200b"}</span>
      <textarea rows={1} value={value} className={cn(text, "size-full resize-none overflow-hidden bg-transparent outline-none placeholder:text-[#716d7a]")} {...props} />
    </span>
  );
}
