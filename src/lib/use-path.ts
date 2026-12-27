// Knows which page is open, and moves between pages without reloading.
import { useSyncExternalStore } from "react";

export type Path = "/" | "/write" | "/words";

export function usePath(): Path {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => (["/write", "/words"].includes(location.pathname) ? (location.pathname as Path) : "/"),
  );
}

export function goTo(path: Path, { replace = false } = {}): void {
  history[replace ? "replaceState" : "pushState"](null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}
