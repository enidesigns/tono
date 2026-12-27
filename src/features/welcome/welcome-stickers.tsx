// The stickers on the welcome page. Press a character to hear the message in its tone.
import type { KeyboardEvent, ReactNode } from "react";
import { CharacterSticker } from "@/components/stickers/characters";
import { INK } from "@/components/stickers/shapes";
import type { Place } from "@/components/stickers/sticker";
import {
  AllSavedSticker, NotFoundSticker, NothingYetSticker, OneVoiceSticker, OopsSticker, ShapeSticker, Spark, TryAgainSticker, UndoSticker, YoureInSticker,
} from "@/components/stickers/word-stickers";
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

/** One group on each side of the message, for laptops and larger. */
export function SideGroups(speakingProps: SpeakingProps) {
  const side = "absolute top-19 hidden w-[min(450px,calc((100vw-500px)/2))] overflow-visible select-none lg:block";
  return (
    <>
      <svg viewBox="0 0 450 560" className={`${side} left-0`}>
        <AllSavedSticker x={108} y={72} turn={-12} size={0.9} />
        <TryAgainSticker x={290} y={78} turn={-7} size={0.95} />
        <Speaker tone="detailed" x={170} y={262} turn={8} size={1.18} {...speakingProps} />
        <ShapeSticker shape="smallAsterisk" fill={INK.green} x={364} y={214} turn={14} size={0.8} />
        <NothingYetSticker x={330} y={352} turn={-8} size={0.92} />
        <OopsSticker x={86} y={430} turn={-12} size={0.95} />
        <UndoSticker x={236} y={474} turn={-5} size={0.95} />
        <ShapeSticker shape="heart" fill={INK.pink} x={392} y={456} turn={12} size={0.72} />
        <Spark x={30} y={166} size={0.7} />
        <Spark x={388} y={130} size={0.62} fill={INK.yellow} />
      </svg>
      <svg viewBox="0 0 450 560" className={`${side} right-0`}>
        <Speaker tone="warm" x={130} y={196} turn={-8} size={0.98} {...speakingProps} />
        <Speaker tone="direct" x={318} y={140} turn={8} {...speakingProps} />
        <g className="pointer-events-none"><OneVoiceSticker x={176} y={54} turn={9} size={0.86} /></g>
        <Speaker tone="professional" x={286} y={378} turn={6} {...speakingProps} />
        <YoureInSticker x={128} y={424} turn={-9} size={0.92} />
        <NotFoundSticker x={378} y={268} turn={10} size={0.78} />
        <ShapeSticker shape="cursor" fill={INK.sky} x={392} y={420} size={0.9} />
        <ShapeSticker shape="heart" fill={INK.pink} x={176} y={506} turn={5} size={0.75} />
        <Spark x={216} y={290} size={0.66} fill={INK.yellow} />
        <Spark x={414} y={62} size={0.7} />
        <Spark x={24} y={330} size={0.6} />
      </svg>
    </>
  );
}

/** One smaller group above the message, for phones and tablets. */
export function TopGroup(speakingProps: SpeakingProps): ReactNode {
  return (
    <svg viewBox="0 0 390 196" className="mx-auto block w-full max-w-115 overflow-visible select-none lg:hidden">
      <TryAgainSticker x={330} y={30} turn={8} size={0.62} />
      <OopsSticker x={36} y={42} turn={-12} size={0.56} />
      <Speaker tone="detailed" x={92} y={112} turn={-6} size={0.6} {...speakingProps} />
      <Speaker tone="direct" x={246} y={76} turn={7} size={0.62} {...speakingProps} />
      <Speaker tone="warm" x={176} y={98} turn={-5} size={0.62} {...speakingProps} />
      <Speaker tone="professional" x={310} y={116} turn={6} size={0.6} {...speakingProps} />
      <Spark x={132} y={24} size={0.5} />
      <Spark x={366} y={92} size={0.5} fill={INK.yellow} />
      <Spark x={22} y={164} size={0.45} fill={INK.yellow} />
    </svg>
  );
}
