// Knows which page is open, and moves between pages without reloading.
import { useSyncExternalStore } from "react";

const PAGES = ["/", "/write", "/words", "/claude"] as const;
export type Path = (typeof PAGES)[number];

export function usePath(): Path {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => PAGES.find((page) => page === location.pathname) ?? "/",
  );
}

export function goTo(path: Path, { replace = false } = {}): void {
  history[replace ? "replaceState" : "pushState"](null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}
