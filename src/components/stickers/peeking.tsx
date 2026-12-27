// The stickers tucked behind the sides of the glass frame. Same family as the welcome page, but their own words.
import { Eyes } from "./characters";
import { INK, SHAPES } from "./shapes";
import { Sticker, type Place } from "./sticker";

const centred = { textAnchor: "middle" } as const;

function HiAgainSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={SHAPES.bubble} />}>
      <path d={SHAPES.bubble} fill={INK.green} />
      <text {...centred} y="4" fontSize="50" className="font-chunky" fill={INK.softPink}>hi</text>
      <text {...centred} x="4" y="29" fontSize="33" className="font-script" fill={INK.yellow}>again!</text>
    </Sticker>
  );
}

function AreYouSureSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={SHAPES.burst} />}>
      <path d={SHAPES.burst} fill={INK.yellow} />
      <text {...centred} y="-12" fontSize="25" className="font-script" fill={INK.green}>are you</text>
      <text {...centred} y="21" fontSize="35" className="font-stout" letterSpacing="-1" fill={INK.pink}>sure?</text>
    </Sticker>
  );
}

function AlmostThereSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={SHAPES.ticket} />}>
      <path d={SHAPES.ticket} fill={INK.blue} />
      <text {...centred} y="0" fontSize="35" className="font-chunky" fill="#fff">almost</text>
      <text {...centred} x="4" y="29" fontSize="36" className="font-script" fill={INK.lime}>there</text>
    </Sticker>
  );
}

function NoRushSticker(place: Place) {
  return (
    <Sticker {...place} cut={<circle r="66" />}>
      <circle r="66" fill={INK.softPink} />
      <circle r="56" fill="none" stroke={INK.green} strokeWidth="2.5" />
      <text {...centred} y="6" fontSize="46" className="font-poster" fill={INK.green}>NO</text>
      <text {...centred} x="2" y="32" fontSize="35" className="font-script" fill="#d8347f">rush</text>
    </Sticker>
  );
}

/** An exclamation mark, cousin of the question mark. It is not one of the tones. */
function ExclamationSticker(place: Place) {
  return (
    <Sticker {...place} cut={<><path d={SHAPES.exclamation} /><circle cy="74" r="43" /></>}>
      <path d={SHAPES.exclamation} fill={INK.mint} />
      <circle cy="74" r="43" fill={INK.mint} />
      <Eyes gap={17} y={68} size={0.76} />
    </Sticker>
  );
}

/**
 * Goes just before the frame, inside the same box, so the frame covers the inner part of each sticker.
 * Every place is measured in pixels from the frame's own edge.
 */
export function PeekingStickers() {
  const side = "absolute top-0 hidden h-px w-px overflow-visible select-none min-[1320px]:block";
  const corner = "absolute top-0 h-px w-px overflow-visible select-none min-[1320px]:hidden";
  return (
    <div aria-hidden="true" className="peeking">
      {/* Both sides, where there is room */}
      <svg className={`${side} left-0 [--out:-8px]`}>
        <HiAgainSticker x={-66} y={150} turn={-10} />
        <ExclamationSticker x={-60} y={540} turn={-10} />
      </svg>
      <svg className={`${side} right-0 [--out:8px]`}>
        <AreYouSureSticker x={70} y={110} turn={9} />
        <AlmostThereSticker x={66} y={400} turn={-9} size={0.9} />
        <NoRushSticker x={54} y={670} turn={8} />
      </svg>
      {/* Two small ones on the top corners of narrow screens */}
      <svg className={`${corner} left-0`}>
        <HiAgainSticker x={60} y={-27} turn={-8} size={0.58} />
      </svg>
      <svg className={`${corner} right-0`}>
        <AreYouSureSticker x={-58} y={-25} turn={9} size={0.58} />
      </svg>
    </div>
  );
}
