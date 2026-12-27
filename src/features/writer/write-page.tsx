// The page with the tool on it, and the short wait while Tono writes.
import BackIcon from "~icons/lucide/arrow-left";
import { Character } from "@/components/stickers/characters";
import { CornerCharacters } from "@/components/stickers/corner-characters";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import { PageTitle } from "@/components/ui/page-title";
import { goTo } from "@/lib/use-path";
import { BriefForm } from "./brief-form";
import type { Tone } from "./tones";
import type { Writer } from "./use-writer";

export function WritePage({ writer }: { writer: Writer }) {
  return (
    <div className="relative overflow-x-clip pb-16">
      <Header>
        <Button variant="white" onClick={() => goTo("/")}><BackIcon className="arrow-back" /> Home</Button>
      </Header>
      <main className="relative mx-auto max-w-215 px-4 sm:px-6 lg:px-0">
        <PageTitle className="mb-6 text-center sm:-mt-3">What should we write?</PageTitle>
        <div className="relative mt-26 md:mt-10">
          <CornerCharacters />
          <BriefForm writer={writer} />
        </div>
      </main>
    </div>
  );
}

export function WritingScreen({ tone }: { tone: Tone }) {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-32 text-center" role="status">
        <Character tone={tone} className="sway h-40 w-auto" />
        <p className="mt-8 text-[32px] leading-tight font-semibold tracking-[-.04em]">Writing your words</p>
        <p className="mt-2 text-lg text-muted-foreground">This takes a few seconds.</p>
        <Button variant="white" className="mt-7" onClick={() => history.back()}>Cancel</Button>
      </main>
    </div>
  );
}
