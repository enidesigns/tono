// Remembers the chosen app and voice, and asks for new lines only when that pair has not been written yet.
import { useRef, useState } from "react";
import { EXAMPLES, type ExampleId } from "./examples";
import type { AppExample, Lines, Voice } from "./types";
import { appFor, writeLines } from "./write-lines";

type Subject = { kind: "example"; id: ExampleId } | { kind: "own"; product: string };

interface Tono {
  voice: Voice;
  subject: Subject;
  app: AppExample;
  /** Empty while Tono is writing. */
  lines: Lines | null;
  isWriting: boolean;
  problem: string | null;
  changeVoice: (voice: Voice) => void;
  chooseExample: (id: ExampleId) => void;
  writeOwn: (product: string) => void;
}

export function useTono(): Tono {
  const [voice, setVoice] = useState<Voice>("warm");
  const [subject, setSubject] = useState<Subject>({ kind: "example", id: "food" });
  // Everything written so far for visitors' own apps, by app and voice.
  const [written, setWritten] = useState<Record<string, Lines>>({});
  const [isWriting, setIsWriting] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  // Only the newest request may change the screen.
  const latest = useRef(0);

  /** Writes one app in one voice, and goes back to what was on screen if it fails. */
  async function write(product: string, nextVoice: Voice, before: { subject: Subject; voice: Voice }) {
    const request = ++latest.current;
    setProblem(null);
    if (written[keyFor(product, nextVoice)]) return setIsWriting(false);
    setIsWriting(true);
    try {
      const lines = await writeLines(product, nextVoice);
      setWritten((old) => ({ ...old, [keyFor(product, nextVoice)]: lines }));
    } catch (error) {
      if (request !== latest.current) return;
      setProblem((error as Error).message);
      setSubject(before.subject);
      setVoice(before.voice);
    }
    if (request === latest.current) setIsWriting(false);
  }

  const lines = subject.kind === "example" ? EXAMPLES[subject.id].lines[voice] : (written[keyFor(subject.product, voice)] ?? null);
  // What to return to if the next request fails: always something that has been written.
  const settled = useRef({ subject, voice });
  if (lines) settled.current = { subject, voice };

  return {
    voice,
    subject,
    app: subject.kind === "example" ? EXAMPLES[subject.id] : appFor(subject.product),
    lines,
    isWriting,
    problem,
    changeVoice(next) {
      setVoice(next);
      if (subject.kind === "own") void write(subject.product, next, settled.current);
    },
    chooseExample(id) {
      latest.current++;
      setIsWriting(false);
      setProblem(null);
      setSubject({ kind: "example", id });
    },
    writeOwn(product) {
      setSubject({ kind: "own", product });
      void write(product, voice, settled.current);
    },
  };
}

function keyFor(product: string, voice: Voice): string {
  return `${voice}:${product.toLowerCase()}`;
}
