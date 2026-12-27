// Asks Tono's server to write the phone's messages for the visitor's own app.
import type { AppExample, Lines, Voice } from "./types";

interface Copy {
  "Error messages": { title: string; description: string; action: string };
  "Empty states": { heading: string };
  "Button labels": { cancel: string };
  "Modal copy": { title: string; body: string };
  "Toast notifications": Record<"success" | "error" | "info", { message: string }>;
  "Onboarding tooltips": { step1: { heading: string; body: string }; step2: { heading: string } };
}

const PROBLEMS: Record<string, string> = {
  RATE_LIMIT: "Tono is busy right now. Wait a minute, then try again.",
  OFFLINE: "You’re offline. Check your connection, then try again.",
};

/** Writes one voice. Throws an error whose message can be shown as it is. */
export async function writeLines(product: string, voice: Voice): Promise<Lines> {
  let answer: Response;
  try {
    answer = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product,
        tone: voice,
        types: ["Error messages", "Empty states", "Button labels", "Modal copy", "Toast notifications", "Onboarding tooltips"],
      }),
    });
  } catch {
    throw new Error(PROBLEMS.OFFLINE);
  }
  const data = (await answer.json().catch(() => ({}))) as { copy?: Copy; code?: string };
  if (!answer.ok || !data.copy) throw new Error(PROBLEMS[data.code ?? ""] ?? "Tono couldn’t write that. Try again.");

  const { copy } = data;
  const failed = copy["Error messages"];
  const toasts = copy["Toast notifications"];
  const tips = copy["Onboarding tooltips"];
  return {
    failed: { title: failed.title, body: failed.description, main: failed.action, other: copy["Button labels"].cancel },
    rows: [toasts.success.message, toasts.info.message, copy["Empty states"].heading, tips.step2.heading].map(firstSentence),
    reminder: { title: tips.step1.heading, body: firstSentence(tips.step1.body) + "." },
    remove: { title: copy["Modal copy"].title, body: firstSentence(copy["Modal copy"].body) + "." },
  };
}

/** Keeps the first sentence, without its full stop, for places with room for one line. */
function firstSentence(text: string): string {
  return text.split(/(?<=[.?])\s/)[0].replace(/\.$/, "");
}

const ICON_WORDS: [RegExp, string][] = [
  [/\bdogs?\b|\bpets?\b|puppy|\bvet/i, "dog"],
  [/music|song|playlist/i, "music"],
  [/photo|camera/i, "camera"],
  [/plant|garden/i, "potted-plant"],
  [/food|restaurant|recipe|burger|meal|kitchen|cook/i, "hamburger"],
  [/pizza/i, "pizza"],
  [/taxi|ride|driver|\bcars?\b/i, "taxi"],
  [/gym|fitness|workout|training/i, "dumbbell"],
  [/flight|travel|trip|holiday|visa/i, "airplane-take-off"],
  [/shop|store|market|fashion|cloth/i, "shopping-cart"],
  [/health|doctor|clinic|medic|hospital/i, "stethoscope"],
  [/book|read|school|learn|stud|course|scholar/i, "book"],
  [/home|house|rent|property/i, "home"],
  [/chat|messag|friend|dating|social/i, "chat"],
  [/budget|bank|sav(e|ing)|money|wallet|expens|financ/i, "wallet"],
  [/invoice|pay/i, "money-bag"],
  [/event|calendar|book(ing)|schedul|appointment/i, "calendar"],
  [/deliver|parcel|package|logistic/i, "box"],
  [/gift|birthday/i, "gift"],
];

/** Dresses the phone as the visitor's own app, with an object that suits it. */
export function appFor(product: string): AppExample {
  const icon = ICON_WORDS.find(([words]) => words.test(product))?.[1] ?? "rocket";
  return {
    label: "Yours",
    icon,
    brand: "your app",
    card: { title: product, note: "Your app", end: "" },
    rows: [
      { icon: "ok", end: "9:41 AM" },
      { icon: "bell", end: "9:32 AM" },
      { icon: "box", end: "9:20 AM" },
      { icon: "idea", end: "Mon" },
    ],
  };
}
