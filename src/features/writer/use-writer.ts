// Holds the choices on the form and the words Tono wrote, and moves to the right page as it works.
import { useEffect, useRef, useState } from "react";
import { goTo, usePath } from "@/lib/use-path";
import { useSavedState } from "@/lib/use-saved-state";
import { askTono, type Brief } from "./ask-tono";
import { COPY_TYPES, type Copy, type CopyType } from "./copy-types";
import { TONES } from "./tones";

export interface Result {
  brief: Brief;
  copy: Copy;
}

export interface Writer {
  brief: Brief;
  change: (part: Partial<Brief>) => void;
  result: Result | null;
  isWriting: boolean;
  problem: string | null;
  write: () => void;
  rewrite: (type: CopyType) => Promise<void>;
}

const FIRST_BRIEF: Brief = {
  product: "",
  tone: "warm",
  types: ["Error messages", "Empty states", "Toast notifications"],
  context: { productArea: "", screenOrFlow: "", whoIsUser: "" },
};

function isBrief(saved: Brief): boolean {
  return (
    typeof saved?.product === "string" &&
    TONES.includes(saved.tone) &&
    Array.isArray(saved.types) &&
    saved.types.every((type) => COPY_TYPES.includes(type)) &&
    (["productArea", "screenOrFlow", "whoIsUser"] as const).every((key) => typeof saved.context?.[key] === "string")
  );
}

function isResult(saved: Result | null): boolean {
  return saved === null || (isBrief(saved.brief) && typeof saved.copy === "object" && saved.copy !== null);
}

export function useWriter(): Writer {
  const path = usePath();
  const [brief, setBrief] = useSavedState("tono-brief", FIRST_BRIEF, isBrief);
  const [result, setResult] = useSavedState<Result | null>("tono-result", null, isResult);
  const [isWriting, setIsWriting] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  // The request in progress, so leaving the page can cancel it.
  const request = useRef<AbortController | null>(null);

  // Leaving the results page stops the writing.
  useEffect(() => {
    if (path === "/words") return;
    request.current?.abort();
    request.current = null;
    setIsWriting(false);
  }, [path]);

  // There is nothing to show on the results page until something has been written.
  useEffect(() => {
    if (path === "/words" && !result && !isWriting && !request.current) goTo("/write", { replace: true });
  }, [path, result, isWriting]);

  async function write() {
    const current = new AbortController();
    request.current = current;
    setProblem(null);
    setIsWriting(true);
    goTo("/words");
    try {
      const copy = await askTono(brief, current.signal);
      if (current.signal.aborted) return;
      setResult({ brief, copy });
    } catch (error) {
      if (current.signal.aborted) return;
      setProblem((error as Error).message);
      goTo("/write", { replace: true });
    }
    request.current = null;
    setIsWriting(false);
  }

  /** Writes one card again and leaves the others alone. */
  async function rewrite(type: CopyType) {
    if (!result) return;
    const copy = await askTono({ ...result.brief, types: [type] });
    setResult((old) => (old?.brief === result.brief ? { ...old, copy: { ...old.copy, ...copy } } : old));
  }

  return {
    brief,
    change(part) {
      setProblem(null);
      setBrief((old) => ({ ...old, ...part }));
    },
    result,
    isWriting,
    problem,
    write: () => void write(),
    rewrite,
  };
}
