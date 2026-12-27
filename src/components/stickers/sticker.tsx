// One die-cut sticker: a soft shadow, a white edge around its outline, then the drawing.
import { useId, type CSSProperties, type ReactNode } from "react";

export interface Place {
  x: number;
  y: number;
  turn?: number;
  size?: number;
}

interface StickerProps extends Place {
  /** The outline the white edge follows. */
  cut: ReactNode;
  children: ReactNode;
}

export function Sticker({ x, y, turn = 0, size = 1, cut, children }: StickerProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} className="sticker reacts" style={{ "--wait": `${(x + y) % 450}ms` } as CSSProperties}>
      <g className={turn > 0 ? "sticker-body [--tilt:-6deg]" : "sticker-body [--tilt:6deg]"}>
        <g filter="url(#sticker-shadow)">
          <g className="sticker-edge">{cut}</g>
        </g>
        {children}
      </g>
    </g>
  );
}

/** The shadow all stickers share. Goes on the page once. */
export function StickerShadow() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      {/* A fixed area, because the usual one is measured without the white edge and would cut it off. */}
      <filter id="sticker-shadow" filterUnits="userSpaceOnUse" x="-200" y="-200" width="400" height="400">
        <feDropShadow dx="1" dy="4" stdDeviation="3.5" floodColor="#1e1e2d" floodOpacity=".25" />
      </filter>
    </svg>
  );
}

interface ArchedTextProps {
  children: string;
  radius: number;
  size: number;
  fill: string;
}

/** Words that follow a half circle. */
export function ArchedText({ children, radius, size, fill }: ArchedTextProps) {
  const id = useId();
  return (
    <>
      <path id={id} d={`M${-radius} 0A${radius} ${radius} 0 0 1 ${radius} 0`} fill="none" />
      <text fontSize={size} className="font-chunky" fill={fill} textAnchor="middle" letterSpacing="2">
        <textPath href={`#${id}`} startOffset="50%">{children}</textPath>
      </text>
    </>
  );
}
