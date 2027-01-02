// Chooses the page to show.
import { useEffect } from "react";
import { StickerShadow } from "@/components/stickers/sticker";
import { SafetyNet } from "@/components/ui/safety-net";
import { useWatchingEyes } from "@/components/stickers/watching-eyes";
import { ClaudePage } from "@/features/guide/claude-page";
import { WelcomePage } from "@/features/welcome/welcome-page";
import { ResultsPage } from "@/features/writer/results-page";
import { useWriter, type Writer } from "@/features/writer/use-writer";
import { WritePage, WritingScreen } from "@/features/writer/write-page";
import { usePath, type Path } from "@/lib/use-path";

const TITLES: Record<Path, string> = {
  "/": "Tono: one voice for every word in your app",
  "/write": "Write with Tono",
  "/words": "Your words, by Tono",
  "/claude": "Use Tono in Claude",
};

export function App() {
  const path = usePath();
  const writer = useWriter();
  useWatchingEyes();
  useEffect(() => {
    document.title = TITLES[path];
  }, [path]);
  return (
    <>
      <StickerShadow />
      <SafetyNet>
        <Page path={path} writer={writer} />
      </SafetyNet>
    </>
  );
}

function Page({ path, writer }: { path: Path; writer: Writer }) {
  if (path === "/") return <WelcomePage writer={writer} />;
  if (path === "/write") return <WritePage writer={writer} />;
  if (path === "/claude") return <ClaudePage />;
  if (writer.isWriting) return <WritingScreen tone={writer.brief.tone} />;
  return writer.result && <ResultsPage result={writer.result} onRewrite={writer.rewrite} />;
}
