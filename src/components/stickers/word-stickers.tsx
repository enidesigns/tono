// Stickers that carry the kind of words Tono writes, and a few plain ones to go between them.
import { INK, SHAPES } from "./shapes";
import { ArchedText, Sticker, type Place } from "./sticker";

const centred = { textAnchor: "middle" } as const;

export function AllSavedSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={SHAPES.flower} />}>
      <path d={SHAPES.flower} fill={INK.mint} />
      <ArchedText radius={34} size={19} fill={INK.yellow}>all saved</ArchedText>
      <path d={SHAPES.heart} fill={INK.yellow} transform="translate(0 14) scale(.55)" />
    </Sticker>
  );
}

export function TryAgainSticker(place: Place) {
  return (
    <Sticker {...place} cut={<ellipse rx="104" ry="48" />}>
      <ellipse rx="104" ry="48" fill={INK.lime} />
      <ellipse rx="93" ry="38" fill="none" stroke={INK.green} strokeWidth="2.5" />
      <text {...centred} y="2" fontSize="37" className="font-script" fill={INK.green}>try again</text>
      <text {...centred} y="24" fontSize="14" className="font-chunky" fill="#d8347f">whenever you like</text>
    </Sticker>
  );
}

export function NothingYetSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={SHAPES.stamp} />}>
      <path d={SHAPES.stamp} fill={INK.orange} />
      <text {...centred} y="-3" fontSize="33" fontWeight="500" letterSpacing="-1" fill="#fff">nothing</text>
      <text {...centred} y="28" fontSize="35" className="font-chunky" fill={INK.softPink}>here yet</text>
    </Sticker>
  );
}

export function UndoSticker(place: Place) {
  // The same two words are drawn three times: white edge, blue backing, then the letters.
  const words = (first?: string, second?: string) => (
    <>
      <text {...centred} fontSize="58" className="font-chunky" fill={first}>undo</text>
      <text {...centred} y="34" fontSize="38" className="font-script" fill={second}>undo that</text>
    </>
  );
  return (
    <Sticker {...place} cut={<g className="sticker-edge-wide">{words()}</g>}>
      <g stroke={INK.blue} strokeWidth="18" strokeLinejoin="round">{words(INK.blue, INK.blue)}</g>
      {words(INK.yellow, INK.lime)}
    </Sticker>
  );
}

export function NotFoundSticker(place: Place) {
  return (
    <Sticker {...place} cut={<path d={SHAPES.scallop16} />}>
      <path d={SHAPES.scallop16} fill={INK.yellow} />
      <text {...centred} y="6" fontSize="44" className="font-stout" fill={INK.pink}>404</text>
      <text {...centred} y="27" fontSize="16" className="font-chunky" fill={INK.green}>still looking</text>
    </Sticker>
  );
}

/** A plain shape in one colour. */
export function ShapeSticker({ shape, fill, ...place }: { shape: "heart"; fill: string } & Place) {
  return (
    <Sticker {...place} cut={<path d={SHAPES[shape]} />}>
      <path d={SHAPES[shape]} fill={fill} />
    </Sticker>
  );
}

export function Spark({ x, y, size = 1, fill = INK.sun }: Place & { fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} d={SHAPES.spark} fill={fill} stroke={INK.black} strokeWidth="3.5" strokeLinejoin="round" />;
}
