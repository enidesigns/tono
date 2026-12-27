// What the opening screen shows for one app in one voice.
export const VOICES = ["warm", "professional", "direct", "detailed"] as const;
export type Voice = (typeof VOICES)[number];

export const VOICE_LOOKS: Record<Voice, { name: string; icon: string }> = {
  warm: { name: "Warm", icon: "happy" },
  professional: { name: "Professional", icon: "business" },
  direct: { name: "Direct", icon: "flash-on" },
  detailed: { name: "Detailed", icon: "open-book" },
};

export interface Lines {
  failed: { title: string; body: string; main: string; other: string };
  rows: string[];
  reminder: { title: string; body: string };
  remove: { title: string; body: string };
}

export interface AppExample {
  /** Short name on the picker. */
  label: string;
  icon: string;
  brand: string;
  card: { title: string; note: string; end: string };
  /** Icon and right-hand detail for each line in the list. */
  rows: { icon: string; end: string }[];
}
