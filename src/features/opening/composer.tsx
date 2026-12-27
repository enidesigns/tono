// Where visitors type their own app, or pick an example to see the phone become it.
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ObjectIcon } from "@/components/ui/object-icon";
import { cn } from "@/lib/utils";
import { EXAMPLE_IDS, EXAMPLES, type ExampleId } from "./examples";

interface ComposerProps {
  chosen: ExampleId | null;
  isWriting: boolean;
  problem: string | null;
  onChoose: (id: ExampleId) => void;
  onWrite: (product: string) => void;
}

export function Composer({ chosen, isWriting, problem, onChoose, onWrite }: ComposerProps) {
  const [text, setText] = useState("");
  const product = text.trim();

  return (
    <div className="mt-7 max-w-120 lg:mt-8">
      <form
        className="flex items-center gap-2 rounded-[26px] bg-white p-2 pl-5 shadow-lift focus-within:ring-2 focus-within:ring-foreground"
        onSubmit={(event) => {
          event.preventDefault();
          if (product && !isWriting) onWrite(product);
        }}
      >
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={200}
          aria-label="What are you building?"
          placeholder="What are you building?"
          autoComplete="off"
          enterKeyHint="go"
          className="h-13 min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-[#767680]"
        />
        <Button type="submit" variant="ink" size="hero" disabled={!product || isWriting}>
          {isWriting ? "Writing" : "Write it"}
        </Button>
      </form>
      <p className="mt-2.5 min-h-5 px-5 text-sm text-muted-foreground" role="status">
        {problem ?? (isWriting ? "Writing your app’s messages." : "Like “an app for finding dog walkers”.")}
      </p>

      {/* Examples */}
      <div className="mt-5 flex gap-2.5" role="group" aria-label="Example apps">
        {EXAMPLE_IDS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={chosen === id}
            onClick={() => onChoose(id)}
            className={cn(
              "flex h-25 flex-1 flex-col items-center justify-center gap-1.5 rounded-[24px] text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-foreground",
              chosen === id ? "bg-white shadow-lift" : "bg-[#e3e3e8] text-muted-foreground hover:bg-[#dcdce2]",
            )}
          >
            <ObjectIcon name={EXAMPLES[id].icon} className="size-12" />
            {EXAMPLES[id].label}
          </button>
        ))}
      </div>
    </div>
  );
}
