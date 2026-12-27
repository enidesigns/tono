// Copies text, then shows a tick for a moment.
import { useEffect, useRef, useState, type ComponentProps } from "react";
import CheckIcon from "~icons/lucide/check";
import CopyIcon from "~icons/lucide/copy";
import { Button } from "./button";

interface CopyButtonProps extends Omit<ComponentProps<typeof Button>, "onClick" | "children"> {
  text: string;
  /** What is being copied, for screen readers and the tooltip. */
  label: string;
  /** Shows words beside the icon. */
  children?: string;
}

export function CopyButton({ text, label, children, ...props }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1600);
  }

  const said = state === "copied" ? "Copied" : state === "failed" ? "Couldn’t copy" : null;
  return (
    <Button {...props} onClick={() => void copy()} aria-label={children ? undefined : label} title={children ? undefined : (said ?? label)}>
      {state === "copied" ? <CheckIcon className="draw-tick" /> : <CopyIcon />}
      {children && <span>{said ?? children}</span>}
      <span className="sr-only" role="status">{children ? "" : said}</span>
    </Button>
  );
}
