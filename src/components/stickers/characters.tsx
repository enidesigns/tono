// The four characters. Each is a punctuation mark that stands for one tone.
import { cn } from "@/lib/utils";
import type { Tone } from "@/features/writer/tones";
import { INK, SHAPES } from "./shapes";
import { Sticker, type Place } from "./sticker";

const stroke = { fill: "none", stroke: INK.black, strokeLinecap: "round", strokeLinejoin: "round" } as const;

interface EyesProps {
  gap: number;
  y: number;
  size?: number;
  isFlat?: boolean;
}

/** Eyes looking up, with a smile or a straight mouth. */
export function Eyes({ gap, y, size = 1, isFlat = false }: EyesProps) {
  return (
    <>
      {[-1, 1].map((side) => (
        <g key={side} className="eye-place" transform={`translate(${side * gap} ${y - side * 2}) rotate(${side * -6}) scale(${size})`}>
          <g className="eye">
            <ellipse rx="17" ry="20" fill="#fff" />
            <ellipse className="pupil" cx="5" cy="-8" rx="11.5" ry="10" fill={INK.black} />
          </g>
        </g>
      ))}
      {isFlat ? (
        <path d={`M${-13 * size} ${y + 31 * size}H${13 * size}`} {...stroke} stroke="#fff" strokeWidth={5.5 * size} />
      ) : (
        <path d={`M${-9 * size} ${y + 25 * size}Q0 ${y + 37 * size} ${9 * size} ${y + 25 * size}`} {...stroke} strokeWidth={5 * size} />
      )}
    </>
  );
}

const CUTS: Record<Tone, React.ReactNode> = {
  warm: (
    <>
      <path d={SHAPES.questionHook} style={{ fill: "none", strokeWidth: 64 }} />
      <circle cx="2" cy="88" r="45" />
    </>
  ),
  professional: <path d={SHAPES.comma} />,
  direct: <circle r="82" />,
  detailed: <path d={SHAPES.asterisk} />,
};

const DRAWINGS: Record<Tone, React.ReactNode> = {
  warm: (
    <>
      <path d={SHAPES.questionHook} {...stroke} stroke={INK.pink} strokeWidth="48" />
      <circle cx="2" cy="88" r="45" fill={INK.pink} />
      <Eyes gap={17} y={82} size={0.78} />
    </>
  ),
  professional: (
    <>
      <path d={SHAPES.comma} fill={INK.orange} />
      <Eyes gap={24} y={-20} />
      <path transform="translate(2 40)" d="M0 0L-26-16Q-31 0-26 16ZM0 0L26-16Q31 0 26 16Z" fill={INK.green} stroke={INK.green} strokeWidth="7" strokeLinejoin="round" />
    </>
  ),
  direct: (
    <>
      <circle r="82" fill={INK.black} />
      <Eyes gap={27} y={-8} size={1.1} isFlat />
      <path d="M-50-32L-8-28M8-31L50-37" stroke={INK.black} strokeWidth="16" />
    </>
  ),
  detailed: (
    <>
      <path d={SHAPES.asterisk} fill={INK.blue} />
      <Eyes gap={28} y={-2} size={1.1} />
      <circle cx="-28" cy="-1" r="26" {...stroke} strokeWidth="5.5" />
      <circle cx="28" cy="-3" r="26" {...stroke} strokeWidth="5.5" />
    </>
  ),
};

/** Room each character needs, including its white edge. */
const FRAMES: Record<Tone, string> = {
  warm: "-95 -130 190 280",
  professional: "-90 -90 180 240",
  direct: "-105 -105 210 210",
  detailed: "-145 -145 290 290",
};

/** A character placed inside a larger drawing. */
export function CharacterSticker({ tone, ...place }: { tone: Tone } & Place) {
  return <Sticker {...place} cut={CUTS[tone]}>{DRAWINGS[tone]}</Sticker>;
}

/** A character on its own. */
export function Character({ tone, className }: { tone: Tone; className?: string }) {
  return (
    <svg viewBox={FRAMES[tone]} className={cn("block overflow-visible", className)} aria-hidden="true">
      <CharacterSticker tone={tone} x={0} y={0} />
    </svg>
  );
}
