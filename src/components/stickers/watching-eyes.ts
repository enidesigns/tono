// Makes every character on the page look towards the mouse, or at the words while someone types.
import { useEffect } from "react";

/** Where a pupil sits when nobody is moving the mouse, and how far it may go without leaving the eye. */
const REST = { x: 5, y: -8 };
const REACH = { x: 5, y: 8.5 };
/** At this distance or more, the eyes look as far as they can. */
const FAR = 70;

export function useWatchingEyes(): void {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;

    function look({ x, y }: { x: number; y: number }) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Everything is measured first and moved after, so the browser only works out the layout once.
        const moves = [...document.querySelectorAll<SVGElement>(".pupil")].map((pupil) => {
          const eye = pupil.closest<SVGGElement>(".eye-place");
          const place = eye?.getScreenCTM();
          if (!place) return null;
          const mouse = new DOMPoint(x, y).matrixTransform(place.inverse());
          const distance = Math.hypot(mouse.x, mouse.y);
          const pull = 1 / Math.max(distance, FAR);
          return { pupil, x: mouse.x * pull * REACH.x - REST.x, y: mouse.y * pull * REACH.y - REST.y };
        });
        for (const move of moves) if (move) move.pupil.style.transform = `translate(${move.x.toFixed(1)}px, ${move.y.toFixed(1)}px)`;
      });
    }

    /** Follows the typing, roughly: the end of a short line, or the far side of a long one. */
    function read({ target }: Event) {
      if (!(target instanceof HTMLElement) || !target.matches("textarea, [role=textbox]")) return;
      const box = target.getBoundingClientRect();
      const length = (target instanceof HTMLTextAreaElement ? target.value : target.textContent ?? "").length;
      look({ x: box.left + Math.min(length * 9, box.width), y: box.top + box.height / 2 });
    }

    function rest() {
      cancelAnimationFrame(frame);
      for (const pupil of document.querySelectorAll<SVGElement>(".pupil")) pupil.style.transform = "";
    }

    window.addEventListener("pointermove", look, { passive: true });
    document.addEventListener("focusin", read);
    document.addEventListener("input", read);
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
      document.removeEventListener("focusin", read);
      document.removeEventListener("input", read);
      document.documentElement.removeEventListener("pointerleave", rest);
    };
  }, []);
}
