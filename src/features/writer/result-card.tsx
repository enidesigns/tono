// One kind of copy: the words on one side, how they look in an app on the other.
import { useState } from "react";
import RedoIcon from "~icons/lucide/rotate-cw";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";
import { linesOf, type Copy, type CopyType } from "./copy-types";
import { Preview } from "./preview";

interface ResultCardProps {
  /** Its place in the list. Later cards arrive a moment later. */
  order: number;
  type: CopyType;
  copy: Copy;
  onRewrite: (type: CopyType) => Promise<void>;
}

export function ResultCard({ order, type, copy, onRewrite }: ResultCardProps) {
  const [isRewriting, setIsRewriting] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const lines = linesOf(copy[type]!);

  async function rewrite() {
    setProblem(null);
    setIsRewriting(true);
    try {
      await onRewrite(type);
    } catch (error) {
      setProblem((error as Error).message);
    }
    setIsRewriting(false);
  }

  return (
    <section aria-label={type} aria-busy={isRewriting} style={{ animationDelay: `${Math.min(order, 5) * 80}ms` }} className="arrive grid gap-2 rounded-4xl bg-white p-3 shadow-card md:grid-cols-2">
      <div className="min-w-0 px-3 pt-3 pb-2 sm:px-5">
        {/* Name, write again, copy */}
        <header className="mb-3 flex items-center gap-2">
          <h2 className="flex-1 text-[21px] font-semibold tracking-tight">{type}</h2>
          <Button variant="quiet" size="icon" onClick={() => void rewrite()} disabled={isRewriting} aria-label={`Write ${type.toLowerCase()} again`} title="Write again">
            <RedoIcon className={cn(isRewriting && "animate-spin-once")} />
          </Button>
          <CopyButton variant="quiet" size="icon" text={lines.map(({ text }) => text).join("\n")} label={`Copy ${type.toLowerCase()}`} />
        </header>
        {problem && <p role="alert" className="mb-2 text-[15px] font-medium text-problem">{problem}</p>}

        {/* The words */}
        <dl className={cn("transition-opacity", isRewriting && "opacity-40")}>
          {lines.map(({ label, text }) => (
            <div key={label} className="group/line flex items-start gap-2 py-2">
              <div key={text} className="fade-in min-w-0 flex-1 wrap-anywhere">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-[17px] leading-snug font-medium">{text}</dd>
              </div>
              <CopyButton
                variant="quiet"
                size="icon-small"
                className="mt-2 mr-1 focus-visible:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover/line:opacity-100 pointer-fine:focus-visible:opacity-100"
                text={text}
                label={`Copy ${label.toLowerCase()}`}
              />
            </div>
          ))}
        </dl>
      </div>
      <div className={cn("grid min-w-0 transition-opacity", isRewriting && "opacity-40")}>
        <Preview type={type} copy={copy} />
      </div>
    </section>
  );
}
