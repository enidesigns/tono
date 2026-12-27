// Tono's opening screen: type an app or pick one, choose a voice, and the whole phone changes how it talks.
import { useRef } from "react";
import { ObjectIcon } from "@/components/ui/object-icon";
import { Composer } from "./composer";
import { Phone } from "./phone";
import { useTono } from "./use-tono";
import { VoiceBar } from "./voice-bar";
import { Words } from "./words";

export function Opening() {
  const { voice, subject, app, lines, isWriting, problem, changeVoice, chooseExample, writeOwn } = useTono();
  const phoneRef = useRef<HTMLElement>(null);
  const fullSet = `/write/index.html?${new URLSearchParams({ voice, ...(subject.kind === "own" && { product: subject.product }) })}`;

  return (
    <main data-voice={voice} className="relative overflow-hidden lg:h-svh lg:min-h-160">
      <div className="mx-auto max-w-320 px-5 lg:grid lg:h-full lg:grid-cols-[minmax(0,1fr)_600px] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:px-12">
        {/* Header */}
        <header className="flex h-18 items-center justify-between lg:col-span-2 lg:h-20">
          <span className="text-[26px] font-extrabold tracking-[-.05em]">tono</span>
        </header>

        {/* Words, and the box to type in */}
        <section className="pt-1 pb-10 lg:self-center lg:pb-16">
          <h1 className="text-[clamp(34px,9.4vw,46px)] leading-[1.04] font-semibold tracking-[-.035em] text-balance lg:text-[clamp(42px,4.2vw,56px)]">
            Your app is always talking. Choose how it sounds.
          </h1>
          <Composer
            chosen={subject.kind === "example" ? subject.id : null}
            isWriting={isWriting}
            problem={problem}
            onChoose={chooseExample}
            onWrite={(product) => {
              writeOwn(product);
              if (window.innerWidth < 1024) phoneRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
          />
          <p className="mt-6 px-1 text-sm text-muted-foreground">
            {subject.kind === "own" && lines && (
              <a href={fullSet} className="mr-4 font-semibold text-foreground underline underline-offset-4">Write the full set</a>
            )}
            <a href="https://icons8.com" className="underline-offset-4 hover:underline">Icons by Icons8</a>
          </p>
        </section>

        {/* The app, with two more messages beside it */}
        <section ref={phoneRef} className="example relative -mx-5 h-(--phone-room) scroll-mt-2 overflow-hidden px-5 lg:mx-0 lg:-mt-14 lg:h-auto lg:overflow-visible lg:px-0" aria-label="Example app">
          <div className="mx-auto w-full max-w-94">
            <Phone app={app} lines={lines} />
          </div>

          <div className="absolute top-47 -right-18 w-52 rounded-3xl bg-white p-4 shadow-lift max-[82rem]:hidden">
            <ObjectIcon name="bell" className="size-10" />
            <p className="mt-2 text-[15px] leading-snug font-semibold"><Words text={lines?.reminder.title} /></p>
            <p className="mt-0.5 text-sm leading-snug text-[#4b4b56]"><Words text={lines?.reminder.body} bar="w-40" /></p>
          </div>

          <div className="absolute top-24 -left-20 w-52 rounded-3xl bg-white p-4 shadow-lift max-[82rem]:hidden">
            <ObjectIcon name="trash" className="size-10" />
            <p className="mt-2 text-[15px] leading-snug font-semibold"><Words text={lines?.remove.title} /></p>
            <p className="mt-0.5 text-sm leading-snug text-[#4b4b56]"><Words text={lines?.remove.body} bar="w-36" /></p>
          </div>
        </section>
      </div>

      {/* Voice switch */}
      <div className="pointer-events-none fixed inset-x-4 bottom-[max(14px,env(safe-area-inset-bottom))] z-10 flex justify-center lg:absolute lg:inset-x-0 lg:bottom-6 lg:mx-auto lg:max-w-320 lg:justify-end lg:px-12">
        <div className="pointer-events-auto max-sm:w-full lg:flex lg:w-150 lg:justify-center">
          <VoiceBar voice={voice} onChange={changeVoice} />
        </div>
      </div>
    </main>
  );
}
