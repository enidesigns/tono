// A page's heading. Takes the focus once when the page opens, so screen readers know they have moved.
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function PageTitle({ className, children }: { className?: string; children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <h1 ref={ref} tabIndex={-1} className={cn("text-[32px] leading-tight font-semibold tracking-[-.04em] outline-none sm:text-[42px]", className)}>
      {children}
    </h1>
  );
}
