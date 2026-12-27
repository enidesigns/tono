// Shows each kind of copy the way it would look inside an app.
import type { ReactNode } from "react";
import AlertIcon from "~icons/lucide/triangle-alert";
import CheckIcon from "~icons/lucide/check";
import CrossIcon from "~icons/lucide/x";
import ImageIcon from "~icons/lucide/image";
import InfoIcon from "~icons/lucide/info";
import { cn } from "@/lib/utils";
import type { Copy, CopyShapes, CopyType } from "./copy-types";

/** Each colour, with a deeper shade of itself for the dots. */
const BACKDROPS: Record<CopyType, string> = {
  "Error messages": "bg-[#ffb3d9] [--dot:#f58cc0]",
  "Warning messages": "bg-[#ffd27a] [--dot:#f0ae3c]",
  "Empty states": "bg-[#d9f27e] [--dot:#b7da42]",
  "Success states": "bg-[#9fe0bf] [--dot:#69c597]",
  "Button labels": "bg-[#cbbcf8] [--dot:#a893ee]",
  "Modal copy": "bg-[#ffbd98] [--dot:#f59763]",
  "Toast notifications": "bg-[#8cc8ff] [--dot:#58a7f0]",
  "Onboarding tooltips": "bg-[#f8ec7c] [--dot:#e3ce36]",
  "404 / offline": "bg-[#c9ccd6] [--dot:#a6abbb]",
};

type Drawings = { [Type in CopyType]: (value: CopyShapes[Type]) => ReactNode };

const DRAWINGS: Drawings = {
  "Error messages": ({ title, description, action }) => (
    <Card title={title} text={description} button={action} icon={<Badge className="bg-[#ffe0ef] text-[#b3125f]"><CrossIcon /></Badge>} />
  ),
  "Warning messages": ({ title, description, action }) => (
    <Card title={title} text={description} button={action} icon={<Badge className="bg-[#ffedcc] text-[#8a4b00]"><AlertIcon /></Badge>} />
  ),
  "Empty states": ({ "illustration label": picture, heading, subtext, cta }) => (
    <Card
      title={heading}
      text={subtext}
      button={cta}
      icon={
        <div className="mb-4 rounded-2xl bg-muted px-4 py-5 text-sm text-muted-foreground">
          <ImageIcon className="mx-auto mb-1.5 size-7" />
          {picture}
        </div>
      }
    />
  ),
  "Success states": ({ heading, body, cta }) => (
    <Card title={heading} text={body} button={cta} icon={<Badge className="bg-[#d5f3e3] text-[#0b6b3f]"><CheckIcon /></Badge>} />
  ),
  "Button labels": ({ primary, secondary, destructive, cancel }) => (
    <div className="grid w-full max-w-70 gap-2.5">
      <FakeButton>{primary}</FakeButton>
      <FakeButton className="bg-white text-foreground">{secondary}</FakeButton>
      <FakeButton className="bg-[#c4281e]">{destructive}</FakeButton>
      <FakeButton className="bg-[#cbbcf8] text-foreground">{cancel}</FakeButton>
    </div>
  ),
  "Modal copy": ({ title, body, "primary action": main, "secondary action": other }) => (
    <div className="w-full max-w-80 rounded-3xl bg-white p-6 shadow-float">
      <p className="text-[19px] leading-tight font-semibold tracking-tight">{title}</p>
      <p className="mt-1.5 text-[15px] leading-snug text-muted-foreground">{body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <FakeButton className="flex-1 bg-muted text-foreground">{other}</FakeButton>
        <FakeButton className="flex-1">{main}</FakeButton>
      </div>
    </div>
  ),
  "Toast notifications": ({ success, error, info }) => (
    <div className="grid justify-items-center gap-2.5">
      <Toast className="bg-[#168a56]" icon={<CheckIcon />}>{success.message}</Toast>
      <Toast className="bg-[#c4281e]" icon={<CrossIcon />}>{error.message}</Toast>
      <Toast className="bg-[#2f6fd6]" icon={<InfoIcon />}>{info.message}</Toast>
    </div>
  ),
  "Onboarding tooltips": ({ step1, step2, step3 }) => (
    <ol className="grid w-full max-w-80 gap-2.5">
      {[step1, step2, step3].map(({ heading, body }, index) => (
        <li key={index} className="flex gap-3 rounded-2xl bg-white p-4 shadow-float">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground text-[13px] font-semibold text-white">{index + 1}</span>
          <div>
            <p className="leading-snug font-semibold">{heading}</p>
            <p className="mt-0.5 text-[15px] leading-snug text-muted-foreground">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  ),
  "404 / offline": ({ heading, subtext, cta }) => (
    <Card title={heading} text={subtext} button={cta} icon={<p className="mb-1 font-stout text-4xl">404</p>} />
  ),
};

/** One kind of copy on its coloured backdrop. The words are also listed beside it, so screen readers skip this. */
export function Preview<Type extends CopyType>({ type, copy }: { type: Type; copy: Copy }) {
  return (
    <div aria-hidden="true" className={cn("dotted grid min-h-70 min-w-0 grid-cols-[minmax(0,1fr)] place-items-center wrap-anywhere rounded-3xl px-4 py-8 sm:px-7", BACKDROPS[type])}>
      {DRAWINGS[type](copy[type] as CopyShapes[Type])}
    </div>
  );
}

function Card({ icon, title, text, button }: { icon: ReactNode; title: string; text: string; button: string }) {
  return (
    <div className="w-full max-w-80 rounded-3xl bg-white p-6 text-center shadow-float">
      {icon}
      <p className="text-[19px] leading-tight font-semibold tracking-tight text-balance">{title}</p>
      <p className="mt-1.5 mb-5 text-[15px] leading-snug text-pretty text-muted-foreground">{text}</p>
      <FakeButton>{button}</FakeButton>
    </div>
  );
}

function Badge({ className, children }: { className: string; children: ReactNode }) {
  return <div className={cn("mx-auto mb-3.5 grid size-11 place-items-center rounded-full [&_svg]:size-5.5", className)}>{children}</div>;
}

function FakeButton({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn("block rounded-full bg-foreground px-4 py-2.5 text-center text-[15.5px] leading-snug font-semibold text-white", className)}>{children}</span>;
}

function Toast({ className, icon, children }: { className: string; icon: ReactNode; children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 rounded-3xl bg-white py-2.5 pr-5 pl-3 text-[15px] leading-snug font-medium shadow-float">
      <span className={cn("grid size-6.5 shrink-0 place-items-center rounded-full text-white [&_svg]:size-4", className)}>{icon}</span>
      {children}
    </p>
  );
}
