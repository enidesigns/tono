// Two characters standing behind the top corners of the glass frame, so their colours show through it.
import type { ReactNode } from "react";
import type { Tone } from "@/features/writer/tones";
import { CharacterSticker } from "./characters";
import type { Place } from "./sticker";

interface CornerCharactersProps {
  /** Large ones need the empty space beside the welcome message. */
  isLarge?: boolean;
  /** How to draw each one, for pages where they can be pressed. */
  draw?: (tone: Tone, place: Place) => ReactNode;
}

/** Goes just before the frame in the same box. Places are in pixels from the frame's own top corners. */
export function CornerCharacters({ isLarge = false, draw = (tone, place) => <CharacterSticker tone={tone} {...place} /> }: CornerCharactersProps) {
  const corner = "stick-on absolute top-0 h-px w-px overflow-visible select-none";
  return (
    <>
      {isLarge && (
        <>
          <svg className={`${corner} left-0 hidden min-[1180px]:block`}>{draw("detailed", { x: 58, y: -92, turn: 8, size: 1.1 })}</svg>
          <svg className={`${corner} right-0 hidden min-[1180px]:block`}>{draw("professional", { x: -60, y: -74, turn: 8, size: 1.1 })}</svg>
        </>
      )}
      <svg className={`${corner} left-0 ${isLarge ? "min-[1180px]:hidden" : ""}`}>{draw("detailed", { x: 62, y: -28, turn: 8, size: 0.52 })}</svg>
      <svg className={`${corner} right-0 ${isLarge ? "min-[1180px]:hidden" : ""}`}>{draw("professional", { x: -58, y: -26, turn: 8, size: 0.58 })}</svg>
    </>
  );
}
