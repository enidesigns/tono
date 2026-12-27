// The bar at the top of every page. The name goes back to the welcome page.
import type { ReactNode } from "react";
import { goTo } from "@/lib/use-path";

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="relative z-10 flex h-20 items-center justify-between px-5 sm:px-12">
      <a
        href="/"
        aria-label="Tono, welcome page"
        className="rounded-lg text-[29px] font-bold tracking-[-.05em] outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-4"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          goTo("/");
        }}
      >
        tono<span className="text-accent">.</span>
      </a>
      {children}
    </header>
  );
}
