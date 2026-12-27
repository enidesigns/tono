// The four tones, and the same message said in each of them.
export const TONES = ["warm", "professional", "direct", "detailed"] as const;
export type Tone = (typeof TONES)[number];

export const TONE_DETAILS: Record<Tone, { name: string; sample: string; chosenClass: string }> = {
  warm: { name: "Warm", sample: "We couldn’t save your photo. Want to try again?", chosenClass: "has-checked:bg-[#ffe3ee]" },
  professional: { name: "Professional", sample: "Your photo could not be saved. Please try again.", chosenClass: "has-checked:bg-[#ffe6d6]" },
  direct: { name: "Direct", sample: "Not saved. Try again.", chosenClass: "has-checked:bg-[#e2e2e8]" },
  detailed: { name: "Detailed", sample: "Your photo was not saved because the album is full. Remove a few, then try again.", chosenClass: "has-checked:bg-[#dfebff]" },
};
