// Turns the finished copy into something to paste or download.
import type { Brief } from "./ask-tono";
import { linesOf, type Copy, type CopyType } from "./copy-types";

/** Everything as plain text, one block for each kind of copy. */
export function asText(types: CopyType[], copy: Copy): string {
  return types
    .filter((type) => copy[type])
    .map((type) => [type, ...linesOf(copy[type]!).map(({ label, text }) => `${label}: ${text}`)].join("\n"))
    .join("\n\n");
}

export function asJson(brief: Brief, copy: Copy): string {
  return JSON.stringify({ product: brief.product, tone: brief.tone, copy }, null, 2);
}

export function download(name: string, content: string, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
