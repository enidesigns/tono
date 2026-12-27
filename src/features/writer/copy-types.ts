// The nine kinds of copy Tono writes, and the plain names shown for their parts.
export interface CopyShapes {
  "Error messages": { title: string; description: string; action: string };
  "Warning messages": { title: string; description: string; action: string };
  "Empty states": { "illustration label": string; heading: string; subtext: string; cta: string };
  "Success states": { heading: string; body: string; cta: string };
  "Button labels": { primary: string; secondary: string; destructive: string; cancel: string };
  "Modal copy": { title: string; body: string; "primary action": string; "secondary action": string };
  "Toast notifications": Record<"success" | "error" | "info", { message: string }>;
  "Onboarding tooltips": Record<"step1" | "step2" | "step3", { heading: string; body: string }>;
  "404 / offline": { heading: string; subtext: string; cta: string };
}

export type CopyType = keyof CopyShapes;
export type Copy = Partial<CopyShapes>;

export const COPY_TYPES: CopyType[] = [
  "Error messages", "Warning messages", "Empty states", "Success states", "Button labels",
  "Modal copy", "Toast notifications", "Onboarding tooltips", "404 / offline",
];

const LABELS: Record<string, string> = {
  "illustration label": "Picture",
  cta: "Button",
  action: "Button",
  "primary action": "Main button",
  "secondary action": "Other button",
  primary: "Main button",
  secondary: "Other button",
  destructive: "Delete button",
  cancel: "Cancel button",
};

export interface CopyLine {
  label: string;
  text: string;
}

/** Lists every piece of text in one kind of copy, with a label for each. */
export function linesOf(value: object, group = ""): CopyLine[] {
  return Object.entries(value).flatMap(([key, inner]) => {
    if (typeof inner === "object") return linesOf(inner, key);
    if (key === "message") return { label: sentence(group), text: inner };
    const label = LABELS[key] ?? sentence(key);
    return { label: group ? `${sentence(group)}, ${label.toLowerCase()}` : label, text: inner };
  });
}

function sentence(key: string): string {
  const spaced = key.replace(/(\D)(\d)/, "$1 $2");
  return spaced[0].toUpperCase() + spaced.slice(1);
}
