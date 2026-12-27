// The first page: a bad message crossed out, the better one in four tones, and the real tool underneath.
import ArrowIcon from "~icons/lucide/arrow-right";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import { BriefForm } from "@/features/writer/brief-form";
import type { Writer } from "@/features/writer/use-writer";
import { goTo } from "@/lib/use-path";
import { LINES, useSpeaking } from "./speaking";
import { SideGroups, TopGroup } from "./welcome-stickers";

export function WelcomePage({ writer }: { writer: Writer }) {
  const { tone, pick } = useSpeaking();
  return (
    <div className="overflow-x-clip pb-16">
      <div className="relative mx-auto max-w-380">
        <Header>
          <Button variant="outline" onClick={() => goTo("/write")}>Open Tono</Button>
        </Header>
        <SideGroups speaking={tone} onPick={pick} />

        {/* The message */}
        <section className="relative px-5 pb-14 text-center lg:mx-auto lg:max-w-125 lg:px-0 lg:pt-13 lg:pb-16">
          <TopGroup speaking={tone} onPick={pick} />
          <p className="relative mt-7 inline-block text-xl font-medium tracking-tight text-muted-foreground lg:mt-0 lg:text-[25px]" aria-hidden="true">
            Oops! Something went wrong.
            <span className="draw-line absolute inset-x-[-8px] top-[54%] h-1 -rotate-1 rounded-full bg-accent" />
          </p>
          <h1 className="sr-only">Tono writes the small words in your app, in one voice</h1>
          <p aria-hidden="true" className="mt-4 grid h-[3em] place-content-center text-[clamp(38px,10.6vw,60px)] leading-none font-semibold tracking-[-.05em] lg:text-[clamp(46px,4.8vw,66px)]">
            <span key={tone} className="fade-in">
              {LINES[tone].map((line) => <span key={line} className="block whitespace-nowrap">{line}</span>)}
            </span>
          </p>
          <p className="mx-auto mt-6 max-w-100 text-lg leading-snug text-pretty text-[#4a4653] lg:text-xl">
            Tono writes the small words in your app, so every one sounds like you.
          </p>
          <Button size="hero" className="mt-7" onClick={() => goTo("/write")}>Start writing <ArrowIcon className="arrow-next" /></Button>
          <p className="mt-3 text-[15px] text-muted-foreground">Free. No sign up.</p>
        </section>
      </div>

      {/* The real tool */}
      <main className="relative mx-auto max-w-250 px-4 sm:px-6 lg:px-0">
        <BriefForm writer={writer} />
      </main>
    </div>
  );
}
