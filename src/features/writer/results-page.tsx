// The finished words, with ways to change them and take them away.
import DownloadIcon from "~icons/lucide/download";
import BackIcon from "~icons/lucide/arrow-left";
import { Character } from "@/components/stickers/characters";
import { SideStickers } from "@/components/stickers/scenes";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Header } from "@/components/ui/header";
import { PageTitle } from "@/components/ui/page-title";
import { goTo } from "@/lib/use-path";
import { ResultCard } from "./result-card";
import { asJson, asText, download } from "./take-away";
import { TONE_DETAILS } from "./tones";
import type { Result, Writer } from "./use-writer";

export function ResultsPage({ result, onRewrite }: { result: Result; onRewrite: Writer["rewrite"] }) {
  const { brief, copy } = result;
  const everything = asText(brief.types, copy);
  // "A photo app" reads better as "for a photo app" in the middle of a sentence.
  const product = brief.product.trim().replace(/^(An?|The|My|Our) /, (word) => word.toLowerCase());

  return (
    <div className="relative overflow-x-clip pb-32">
      <SideStickers scene="results" />
      <Header>
        <Button variant="white" onClick={() => goTo("/")}><BackIcon className="arrow-back" /> Start over</Button>
      </Header>
      <main className="relative mx-auto max-w-250 px-4 sm:px-6 lg:px-0">
        {/* Who wrote it, and for what */}
        <div className="mb-7 flex items-center gap-4 pt-2 sm:gap-6">
          <Character tone={brief.tone} className="h-20 w-auto shrink-0 sm:h-26" />
          <div className="min-w-0">
            <PageTitle className="text-[30px]">Here are your words</PageTitle>
            <p className="mt-1 line-clamp-2 text-[17px] leading-snug wrap-anywhere text-muted-foreground">{TONE_DETAILS[brief.tone].name}, for {product}</p>
          </div>
        </div>
        <div className="grid gap-4">
          {brief.types.filter((type) => copy[type]).map((type, index) => (
            <ResultCard key={type} order={index} type={type} copy={copy} onRewrite={onRewrite} />
          ))}
        </div>
      </main>

      {/* Take everything away */}
      <div className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 flex justify-center">
        <div role="group" aria-label="Take all the words" className="flex gap-1.5 rounded-full bg-foreground p-2 shadow-bar max-[359px]:[&_svg]:hidden">
          <CopyButton variant="white" text={everything} label="Copy all" className="px-4 focus-visible:ring-white">Copy all</CopyButton>
          <Button variant="dim" className="px-4" onClick={() => download("tono-words.txt", everything, "text/plain")}><DownloadIcon /> Text file</Button>
          <Button variant="dim" className="px-4" onClick={() => download("tono-words.json", asJson(brief, copy), "application/json")}><DownloadIcon /> JSON</Button>
        </div>
      </div>
    </div>
  );
}
