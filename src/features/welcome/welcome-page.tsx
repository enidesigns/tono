// The first page: a bad message crossed out, the better one in four tones, and the real tool underneath.
import ArrowIcon from "~icons/lucide/arrow-right";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import { BriefForm } from "@/features/writer/brief-form";
import type { Writer } from "@/features/writer/use-writer";
import { goTo } from "@/lib/use-path";
import { cn } from "@/lib/utils";
import { LINES, useSpeaking } from "./speaking";
import { FrameCharacters, SideGroups, TopGroup } from "./welcome-stickers";

export function WelcomePage({ writer }: { writer: Writer }) {
  const { tone, isOpening, pick } = useSpeaking();
  return (
    <div className="overflow-x-clip pb-12">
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
            <span key={tone} className={isOpening ? undefined : "fade-in"}>
              {LINES[tone].map((line, index) => (
                <span key={line} style={{ animationDelay: `${index * 90}ms` }} className={cn("block whitespace-nowrap", isOpening && "rise")}>{line}</span>
              ))}
            </span>
          </p>
          <p className="rise [animation-delay:300ms] mx-auto mt-6 max-w-100 text-lg leading-snug text-pretty text-[#4a4653] lg:text-xl">
            Tono writes the small words in your app, so every one sounds like you.
          </p>
          <Button size="hero" className="rise mt-7 [animation-delay:380ms]" onClick={() => goTo("/write")}>Start writing <ArrowIcon className="arrow-next" /></Button>
          <p className="rise mt-3 [animation-delay:440ms] text-[15px] text-muted-foreground">
            Free. No sign up.{" "}
            <a
              href="/claude"
              className="rounded font-semibold whitespace-nowrap text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                goTo("/claude");
              }}
            >
              Use it in Claude
            </a>
          </p>
        </section>
      </div>

      {/* The real tool */}
      <main className="relative mx-auto max-w-250 px-4 sm:px-6 lg:px-0">
        <div className="relative max-[1180px]:mt-10">
          <FrameCharacters speaking={tone} onPick={pick} />
          <BriefForm writer={writer} />
        </div>
      </main>

      {/* Who made it */}
      <footer className="px-5 pt-12 text-center text-[15px] text-muted-foreground">
        Made by <span className="font-semibold text-foreground">Eniola Olaniyi</span>
      </footer>
    </div>
  );
}
