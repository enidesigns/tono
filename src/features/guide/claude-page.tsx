// How to add Tono to Claude, one step at a time.
import { Fragment, type ReactNode } from "react";
import BackIcon from "~icons/lucide/arrow-left";
import OutIcon from "~icons/lucide/arrow-up-right";
import { CornerCharacters } from "@/components/stickers/corner-characters";
import { Button, buttonVariants } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Header } from "@/components/ui/header";
import { PageTitle } from "@/components/ui/page-title";
import { goTo } from "@/lib/use-path";

const CONNECTORS = "https://claude.ai/customize/connectors";
const ADDRESS = "https://tonowrites.vercel.app/api/mcp";
const FIRST_MESSAGE = "Use Tono to write the error messages for my app. Keep it warm.";

export function ClaudePage() {
  return (
    <div className="relative overflow-x-clip pb-16">
      <Header>
        <Button variant="white" onClick={() => goTo("/")}><BackIcon className="arrow-back" /> Home</Button>
      </Header>
      <main className="relative mx-auto max-w-180 px-4 sm:px-6 lg:px-0">
        <PageTitle className="text-center sm:-mt-3">Use Tono in Claude</PageTitle>
        <p className="mx-auto mt-2 max-w-100 text-center text-lg leading-snug text-pretty text-muted-foreground">
          Set it up once, then ask for words while you build.
        </p>
        <div className="relative mt-26">
          <CornerCharacters />
          <ol className="relative grid gap-9 rounded-4xl bg-white/42 p-5 shadow-glass backdrop-blur-2xl backdrop-saturate-150 sm:p-10">
            <Step number={1} title="Open Claude’s connectors page">
              <p>Use your web browser on a computer, not the Claude app.</p>
              <a href={CONNECTORS} target="_blank" rel="noreferrer" className={buttonVariants({ className: "mt-4" })}>
                Open Claude <OutIcon />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Step>
            <Step number={2} title="Add a custom connector">
              <p>Press <Name>Add</Name>, then choose <Name>Add custom connector</Name>.</p>
            </Step>
            <Step number={3} title="Paste this link">
              <ToCopy text={ADDRESS} label="Copy the link" />
              <p className="mt-3">Press <Name>Continue</Name>, name it Tono, then press <Name>Add</Name>. There is nothing to sign in to.</p>
            </Step>
            <Step number={4} title="Ask for some words">
              <p>Start a new chat and try this one.</p>
              <ToCopy text={FIRST_MESSAGE} label="Copy the message" />
            </Step>
          </ol>
        </div>
        <p className="mx-auto mt-6 max-w-110 text-center text-[15px] leading-snug text-pretty text-muted-foreground">
          Tono is free and shared by everyone. If it says it’s busy, wait a minute and ask again.
        </p>
      </main>
    </div>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 sm:gap-5">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-chosen text-[17px] font-bold">{number}</span>
      <div className="min-w-0 flex-1 pt-0.5 text-[17px] leading-snug text-pretty text-muted-foreground">
        <h2 className="mb-1 text-xl font-semibold tracking-tight text-foreground">{title}</h2>
        {children}
      </div>
    </li>
  );
}

/** The name of a button in Claude. */
function Name({ children }: { children: string }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}

/** Something to take away, with its own copy button. */
function ToCopy({ text, label }: { text: string; label: string }) {
  return (
    <div className="mt-3 flex flex-col gap-3 rounded-[20px] bg-white/70 p-4 shadow-frame sm:flex-row sm:items-center sm:justify-between sm:pl-5">
      <p className="text-[15px] font-medium wrap-anywhere text-foreground sm:text-[17px]">
        {/* A long link may only break before a slash. */}
        {text.split(/(?<=[^/])(?=\/[^/])/).map((part, index) => <Fragment key={index}>{index > 0 && <wbr />}{part}</Fragment>)}
      </p>
      <CopyButton text={text} label={label}>Copy</CopyButton>
    </div>
  );
}
