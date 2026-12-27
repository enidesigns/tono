// The stickers on the welcome page. Press a character to hear the message in its tone.
import type { KeyboardEvent, ReactNode } from "react";
import { CharacterSticker } from "@/components/stickers/characters";
import { CornerCharacters } from "@/components/stickers/corner-characters";
import { INK } from "@/components/stickers/shapes";
import type { Place } from "@/components/stickers/sticker";
import { NotFoundSticker, NothingYetSticker, Spark, TryAgainSticker } from "@/components/stickers/word-stickers";
import { TONE_DETAILS, type Tone } from "@/features/writer/tones";

interface SpeakingProps {
  speaking: Tone;
  onPick: (tone: Tone) => void;
}

/** A character you can press. */
function Speaker({ tone, speaking, onPick, ...place }: { tone: Tone } & SpeakingProps & Place) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Hear it in the ${TONE_DETAILS[tone].name.toLowerCase()} tone`}
      aria-pressed={speaking === tone}
      data-speaking={speaking === tone}
      className="nod cursor-pointer rounded-3xl outline-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ring"
      onClick={() => onPick(tone)}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onPick(tone);
      }}
    >
      <CharacterSticker tone={tone} {...place} />
    </g>
  );
}

/** One group on each side of the message, for laptops and larger. The other two characters stand behind the frame. */
export function SideGroups(speakingProps: SpeakingProps) {
  const side = "stick-on absolute top-19 hidden w-[min(450px,calc((100vw-500px)/2))] overflow-visible select-none lg:block";
  return (
    <>
      <svg viewBox="0 0 450 350" className={`${side} left-0`}>
        <TryAgainSticker x={236} y={96} turn={-8} />
        <NothingYetSticker x={150} y={262} turn={-9} />
        <Spark x={70} y={120} size={0.7} />
        <Spark x={350} y={250} size={0.62} fill={INK.yellow} />
      </svg>
      <svg viewBox="0 0 450 350" className={`${side} right-0`}>
        <Speaker tone="warm" x={130} y={180} turn={-8} size={0.98} {...speakingProps} />
        <Speaker tone="direct" x={318} y={140} turn={8} {...speakingProps} />
        <NotFoundSticker x={340} y={300} turn={10} size={0.86} />
        <Spark x={414} y={62} size={0.7} />
      </svg>
    </>
  );
}

/** One smaller group above the message, for phones and tablets. */
export function TopGroup(speakingProps: SpeakingProps): ReactNode {
  return (
    <svg viewBox="0 0 390 180" className="stick-on mx-auto block max-h-[38svh] w-full max-w-115 overflow-visible select-none lg:hidden">
      <NothingYetSticker x={76} y={92} turn={-9} size={0.66} />
      <Speaker tone="warm" x={176} y={88} turn={-8} size={0.7} {...speakingProps} />
      <Speaker tone="direct" x={274} y={106} turn={7} size={0.7} {...speakingProps} />
      <TryAgainSticker x={318} y={34} turn={8} size={0.6} />
      <Spark x={122} y={28} size={0.5} />
      <Spark x={356} y={98} size={0.5} fill={INK.yellow} />
      <Spark x={104} y={152} size={0.45} fill={INK.yellow} />
    </svg>
  );
}

/** The two characters behind the frame's top corners. */
export function FrameCharacters(speakingProps: SpeakingProps) {
  return <CornerCharacters isLarge draw={(tone, place) => <Speaker tone={tone} {...place} {...speakingProps} />} />;
}
