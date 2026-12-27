// Where the stickers sit beside the results. Hidden when the window has no room for them.
import type { ReactNode } from "react";
import { INK } from "./shapes";
import { AllSavedSticker, NotFoundSticker, ShapeSticker, Spark, UndoSticker } from "./word-stickers";

const SCENES = {
  results: {
    layout: "[--card:1000px] [--side:187px] min-[1280px]:block",
    left: (
      <>
        <AllSavedSticker x={92} y={330} turn={-12} size={0.95} />
        <NotFoundSticker x={92} y={850} turn={10} size={0.85} />
        <Spark x={118} y={620} size={0.7} fill={INK.yellow} />
      </>
    ),
    right: (
      <>
        <UndoSticker x={97} y={420} turn={8} size={0.72} />
        <ShapeSticker shape="heart" fill={INK.pink} x={93} y={760} turn={12} size={0.7} />
        <Spark x={75} y={240} size={0.75} />
      </>
    ),
  },
} satisfies Record<string, { layout: string; left: ReactNode; right: ReactNode }>;

export function SideStickers({ scene }: { scene: keyof typeof SCENES }) {
  const { layout, left, right } = SCENES[scene];
  const side = "absolute top-0 w-[min(var(--side),calc((100vw-var(--card))/2-15px))] overflow-visible";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 hidden select-none ${layout}`}>
      <svg viewBox="0 0 187 940" className={`${side} right-[calc(50%+var(--card)/2)]`}>{left}</svg>
      <svg viewBox="0 0 187 940" className={`${side} left-[calc(50%+var(--card)/2)]`}>{right}</svg>
    </div>
  );
}
