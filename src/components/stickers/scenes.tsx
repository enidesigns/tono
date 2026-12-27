// Where the stickers sit beside the tool and the results. Hidden when the window has no room for them.
import type { ReactNode } from "react";
import { CharacterSticker } from "./characters";
import { INK } from "./shapes";
import { AllSavedSticker, NotFoundSticker, OopsSticker, ShapeSticker, Spark, TryAgainSticker, UndoSticker } from "./word-stickers";

const SCENES = {
  tool: {
    // The card is 860px wide, and each side has 257px of room on a common laptop.
    layout: "[--card:860px] [--side:257px] min-[1180px]:block",
    left: (
      <>
        <CharacterSticker tone="detailed" x={132} y={410} turn={-10} size={0.9} />
        <TryAgainSticker x={134} y={690} turn={-8} size={0.9} />
        <Spark x={216} y={236} size={0.8} />
        <Spark x={110} y={850} size={0.7} fill={INK.yellow} />
      </>
    ),
    right: (
      <>
        <CharacterSticker tone="professional" x={111} y={330} turn={8} />
        <OopsSticker x={99} y={620} turn={-10} size={0.98} />
        <ShapeSticker shape="heart" fill={INK.pink} x={43} y={810} turn={12} size={0.72} />
        <Spark x={39} y={486} size={0.7} fill={INK.yellow} />
      </>
    ),
  },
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
  const frame = scene === "tool" ? "0 0 257 940" : "0 0 187 940";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 hidden select-none ${layout}`}>
      <svg viewBox={frame} className={`${side} right-[calc(50%+var(--card)/2)]`}>{left}</svg>
      <svg viewBox={frame} className={`${side} left-[calc(50%+var(--card)/2)]`}>{right}</svg>
    </div>
  );
}
