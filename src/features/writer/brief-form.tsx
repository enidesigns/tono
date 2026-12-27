// The tool itself: what you are building, the tone, and what you need words for.
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import ArrowIcon from "~icons/lucide/arrow-right";
import CheckIcon from "~icons/lucide/check";
import PlusIcon from "~icons/lucide/plus";
import { Character } from "@/components/stickers/characters";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Brief } from "./ask-tono";
import { COPY_TYPES, type CopyType } from "./copy-types";
import { TONE_DETAILS, TONES } from "./tones";
import type { Writer } from "./use-writer";

const LONGEST = 200;

const CONTEXT_FIELDS: { key: keyof Brief["context"]; label: string; example: string }[] = [
  { key: "productArea", label: "Which part of it?", example: "Checkout, or the admin area" },
  { key: "screenOrFlow", label: "Which screen?", example: "Payment details" },
  { key: "whoIsUser", label: "Who is using it?", example: "A first-time customer" },
];

const control = "has-focus-visible:ring-3 has-focus-visible:ring-ring has-focus-visible:ring-offset-2";
const field = "w-full rounded-2xl bg-muted outline-none placeholder:text-[#716d7a] focus-visible:ring-2 focus-visible:ring-ring";

export function BriefForm({ writer }: { writer: Writer }) {
  const { brief, change, write, problem } = writer;
  const [isContextOpen, setIsContextOpen] = useState(() => Object.values(brief.context).some(Boolean));
  // Which question still needs an answer, shown only after pressing the button.
  const [missing, setMissing] = useState<"product" | "types" | null>(null);
  const productRef = useRef<HTMLTextAreaElement>(null);
  const problemRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (problem) problemRef.current?.scrollIntoView({ block: "center" });
  }, [problem]);

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (!brief.product.trim()) {
      setMissing("product");
      productRef.current?.focus();
      return;
    }
    if (!brief.types.length) return setMissing("types");
    setMissing(null);
    write();
  }

  function toggle(type: CopyType) {
    setMissing(null);
    // Kept in the order shown on the page, so results come back in that order too.
    change({ types: COPY_TYPES.filter((each) => (each === type) !== brief.types.includes(each)) });
  }

  const hasAll = brief.types.length === COPY_TYPES.length;

  return (
    <form
      onSubmit={submit}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) submit();
      }}
      noValidate
      className="@container relative rounded-4xl bg-white p-5 shadow-card sm:p-10"
    >
      {/* What are you building? */}
      <div>
        <label htmlFor="product" className="text-xl font-semibold tracking-tight">What are you building?</label>
        <div className={cn("relative mt-3 rounded-[20px] bg-muted focus-within:ring-2 focus-within:ring-ring", missing === "product" && "ring-2 ring-problem")}>
          <textarea
            id="product"
            ref={productRef}
            value={brief.product}
            onChange={(event) => {
              setMissing(null);
              change({ product: event.target.value });
            }}
            maxLength={LONGEST}
            rows={2}
            placeholder="A photo album app for families"
            aria-invalid={missing === "product"}
            aria-describedby={missing === "product" ? "product-missing" : undefined}
            className="block w-full resize-none bg-transparent px-5 pt-4 text-[19px] leading-snug outline-none placeholder:text-[#716d7a]"
          />
          <div className="flex items-center justify-between px-5 pb-3 text-[15px] text-muted-foreground">
            <Button variant="text" size="text" aria-expanded={isContextOpen} aria-controls="context" onClick={() => setIsContextOpen(!isContextOpen)}>
              <PlusIcon className={cn("transition-transform motion-reduce:transition-none", isContextOpen && "rotate-45")} />
              {isContextOpen ? "Hide context" : "Add context"}
            </Button>
            <span aria-hidden="true">{brief.product.length}/{LONGEST}</span>
          </div>
        </div>
        {missing === "product" && <Problem id="product-missing">Tell Tono what you’re building first.</Problem>}

        {/* Extra details, only when asked for */}
        <div id="context" hidden={!isContextOpen} className="mt-3">
          <div className="grid gap-3 @2xl:grid-cols-3">
            {CONTEXT_FIELDS.map(({ key, label, example }) => (
              <label key={key} className="block text-[15px] font-medium">
                {label}
                <input
                  value={brief.context[key]}
                  onChange={(event) => change({ context: { ...brief.context, [key]: event.target.value } })}
                  maxLength={100}
                  placeholder={example}
                  autoComplete="off"
                  className={cn(field, "mt-1.5 h-12 px-4 text-base font-normal")}
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Choose a tone */}
      <fieldset className="mt-9">
        <legend className="text-xl font-semibold tracking-tight">Choose a tone</legend>
        <div className="mt-3 grid gap-3 @xl:grid-cols-2 @4xl:grid-cols-4">
          {TONES.map((tone) => {
            const { name, sample, chosenClass } = TONE_DETAILS[tone];
            return (
              <label
                key={tone}
                className={cn(
                  "flex cursor-pointer items-center gap-4 rounded-3xl bg-muted px-4 py-4 transition-colors hover:bg-[#ececf0] has-checked:shadow-[inset_0_0_0_2.5px_var(--color-foreground)] @xl:gap-5 @xl:px-5 @4xl:flex-col @4xl:items-start @4xl:gap-3 @4xl:pb-5",
                  control,
                  chosenClass,
                )}
              >
                <input type="radio" name="tone" value={tone} checked={brief.tone === tone} onChange={() => change({ tone })} className="sr-only" />
                <span className="flex w-14 shrink-0 justify-center @4xl:justify-start">
                  <Character tone={tone} className="h-17 w-auto" />
                </span>
                <span>
                  <span className="block text-lg font-semibold">{name}</span>
                  <span className="mt-0.5 block text-[15px] leading-snug text-muted-foreground">{sample}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* What do you need words for? */}
      <fieldset className="mt-9">
        <legend className="sr-only">What do you need words for?</legend>
        <div className="flex flex-wrap items-center justify-between gap-x-3">
        <span aria-hidden="true" className="text-[19px] font-semibold tracking-tight sm:text-xl">What do you need words for?</span>
        <Button
          variant="text"
          size="text"
          className="font-medium text-muted-foreground"
          onClick={() => {
            setMissing(null);
            change({ types: hasAll ? [] : COPY_TYPES });
          }}
        >
          {hasAll ? "Clear all" : "Select all"}
        </Button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {COPY_TYPES.map((type) => (
            <label
              key={type}
              className={cn("group inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-muted px-4 text-[15.5px] font-medium transition-colors hover:bg-[#ececf0] has-checked:bg-chosen has-checked:pl-3", control)}
            >
              <input type="checkbox" checked={brief.types.includes(type)} onChange={() => toggle(type)} className="sr-only" />
              <CheckIcon className="hidden size-4.5 group-has-checked:block" aria-hidden="true" />
              {type}
            </label>
          ))}
        </div>
        {missing === "types" && <Problem>Pick at least one.</Problem>}
      </fieldset>

      <Button type="submit" size="hero" className="mt-8 w-full">
        Write my words <ArrowIcon />
      </Button>
      {problem && (
        <p ref={problemRef} role="alert" className="mt-4 rounded-2xl bg-[#fdeceb] px-5 py-3.5 text-center font-medium text-problem">
          {problem} Your choices are still here.
        </p>
      )}
    </form>
  );
}

function Problem({ id, children }: { id?: string; children: ReactNode }) {
  return <p id={id} role="alert" className="mt-2 text-[15px] font-medium text-problem">{children}</p>;
}
