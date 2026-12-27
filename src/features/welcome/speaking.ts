// The welcome message in each tone, and which tone is speaking now.
import { useEffect, useState } from "react";
import { TONES, type Tone } from "@/features/writer/tones";

export const LINES: Record<Tone, string[]> = {
  warm: ["We couldn’t save", "your photo.", "Try again?"],
  professional: ["Your photo could", "not be saved.", "Please try again."],
  direct: ["Not saved.", "Try again."],
  detailed: ["Your album is full,", "so your photo", "was not saved."],
};

const PAUSE = 3400;

/** Goes through the four tones once, then rests on the first. Picking one stops it. */
export function useSpeaking(): { tone: Tone; isOpening: boolean; pick: (tone: Tone) => void } {
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState<Tone | null>(null);

  useEffect(() => {
    if (picked || turn >= TONES.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setTurn(turn + 1), PAUSE);
    return () => clearTimeout(timer);
  }, [turn, picked]);

  // True until the message changes for the first time.
  const isOpening = turn === 0 && !picked;
  return { isOpening, tone: picked ?? TONES[turn % TONES.length], pick: setPicked };
}
