// Asks Tono's server for copy. The prompt and the AI model live on the server, in api/generate.js.
import type { Copy, CopyType } from "./copy-types";
import type { Tone } from "./tones";

export interface Brief {
  product: string;
  tone: Tone;
  types: CopyType[];
  context: { productArea: string; screenOrFlow: string; whoIsUser: string };
}

const PROBLEMS: Record<string, string> = {
  RATE_LIMIT: "Tono is busy right now. Wait a minute, then try again.",
  TOO_SLOW: "That took too long. Check your connection, then try again.",
  OFFLINE: "You’re offline. Check your connection, then try again.",
};

/** The server gives up after 30 seconds, so a longer silence means the connection is stuck. */
const PATIENCE = 40_000;

/** Writes the copy. Throws an error whose message can be shown as it is. */
export async function askTono(brief: Brief, signal?: AbortSignal): Promise<Copy> {
  let answer: Response;
  const waiting = new AbortController();
  const giveUp = setTimeout(() => waiting.abort(), PATIENCE);
  const cancel = () => waiting.abort();
  signal?.addEventListener("abort", cancel);
  try {
    answer = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(brief),
      signal: waiting.signal,
    });
  } catch {
    throw new Error(waiting.signal.aborted ? PROBLEMS.TOO_SLOW : PROBLEMS.OFFLINE);
  } finally {
    clearTimeout(giveUp);
    signal?.removeEventListener("abort", cancel);
  }
  const data = (await answer.json().catch(() => ({}))) as { copy?: Copy; code?: string };
  if (!answer.ok || !data.copy) throw new Error(PROBLEMS[data.code ?? ""] ?? "Tono couldn’t write that. Try again.");
  return data.copy;
}
