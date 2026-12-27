// The stickers tucked behind the glass frame: things you meet in an app, peeking over its top edge.
import { Eyes } from "./characters";
import { INK } from "./shapes";
import { Sticker, type Place } from "./sticker";

const centred = { textAnchor: "middle" } as const;

const TOAST = "M-56 64V-6C-84-14-84-64-40-66H40C84-64 84-14 56-6V64Q56 74 46 74H-46Q-56 74-56 64Z";
const BUBBLE = "M-58-46H58Q84-46 84-20V16Q84 42 58 42H-8L-38 72L-34 42H-58Q-84 42-84 16V-20Q-84-46-58-46Z";
const PENCIL = "M-8-82Q0-92 8-82L38-34V120H-38V-34Z";

/** A slice of toast, for toast notifications. */
function ToastSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={TOAST} />}>
      <path d={TOAST} fill="#b9773f" />
      <path d={TOAST} fill="#ffe3a6" transform="translate(0 1) scale(.86)" />
      <Eyes gap={23} y={-24} />
    </Sticker>
  );
}

/** The pencil that does the writing. */
function PencilSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={PENCIL} />}>
      <path d={PENCIL} fill={INK.yellow} />
      <path d="M-8-82Q0-92 8-82L38-34Q28-44 19-34Q10-44 0-34Q-10-44-19-34Q-28-44-38-34Z" fill="#ffdcb0" />
      <path d="M-8-82Q0-92 8-82L18-66H-18Z" fill={INK.black} />
      <Eyes gap={17} y={-8} size={0.8} />
    </Sticker>
  );
}

function PsstSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={BUBBLE} />}>
      <path d={BUBBLE} fill="#c7b5ff" />
      <text {...centred} y="12" fontSize="47" className="font-chunky" fill={INK.black}>psst…</text>
    </Sticker>
  );
}

/** The key that gets you out of anything. */
function EscapeKeySticker(place: Place) {
  return (
    <Sticker {...place} cut={<rect x="-56" y="-56" width="112" height="116" rx="24" />}>
      <rect x="-56" y="-56" width="112" height="116" rx="24" fill={INK.blue} />
      <rect x="-45" y="-51" width="90" height="88" rx="18" fill={INK.sky} />
      <text {...centred} y="4" fontSize="36" fontWeight="700" letterSpacing="-1" fill={INK.black}>esc</text>
    </Sticker>
  );
}

function SwitchSticker(place: Place) {
  return (
    <Sticker {...place} cut={<rect x="-78" y="-42" width="156" height="84" rx="42" />}>
      <rect x="-78" y="-42" width="156" height="84" rx="42" fill={INK.mint} />
      <circle cx="36" r="33" fill="#fff" />
      <text {...centred} x="-30" y="13" fontSize="38" className="font-chunky" fill="#fff">on</text>
    </Sticker>
  );
}

/** Sits directly above the frame. Whatever hangs below its edge is seen through the glass. */
export function PeekingStickers() {
  return (
    <>
      <svg viewBox="0 0 1000 100" className="peeking hidden w-full overflow-visible select-none sm:block" aria-hidden="true">
        <EscapeKeySticker x={128} y={76} turn={-9} />
        <ToastSticker x={318} y={84} turn={5} />
        <PsstSticker x={512} y={60} turn={-5} />
        <PencilSticker x={694} y={90} turn={8} />
        <SwitchSticker x={868} y={74} turn={-8} />
      </svg>
      <svg viewBox="0 0 360 64" className="peeking block w-full overflow-visible select-none sm:hidden" aria-hidden="true">
        <ToastSticker x={72} y={54} turn={-6} size={0.64} />
        <PsstSticker x={186} y={36} turn={4} size={0.62} />
        <PencilSticker x={290} y={56} turn={8} size={0.66} />
      </svg>
    </>
  );
}
