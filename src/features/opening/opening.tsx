// Tono's opening screen: choose a voice and watch a whole app change how it talks.
import { motion } from "motion/react";
import { useState } from "react";
import ReminderIcon from "~icons/fluent-color/calendar-clock-24";
import DraftIcon from "~icons/fluent-color/document-24";
import { Button } from "@/components/ui/button";
import { Phone } from "./phone";
import { VoiceBar } from "./voice-bar";
import { LINES, type Voice } from "./voices";
import { Words } from "./words";

export function Opening() {
  // The voice every message on the screen is written in.
  const [voice, setVoice] = useState<Voice>("warm");
  const lines = LINES[voice];
  const start = `/write/index.html?voice=${voice}`;

  return (
    <main data-voice={voice} className="relative isolate h-svh min-h-155 phone:min-h-125 overflow-hidden">
      {/* Coloured light behind the phone */}
      <div className="glow absolute top-[-18%] right-[2%] -z-10 size-[min(56vw,820px)] rounded-full bg-(--glow-a) opacity-60 blur-[110px]" />
      <div className="glow absolute right-[-10%] bottom-[-30%] -z-10 size-[min(48vw,700px)] rounded-full bg-(--glow-b) opacity-60 blur-[110px]" />

      <div className="mx-auto grid h-full max-w-320 grid-rows-[auto_auto_1fr] px-5 lg:grid-cols-[minmax(0,1fr)_600px] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:px-12">
        {/* Header */}
        <header className="flex h-18 items-center justify-between lg:col-span-2 lg:h-20">
          <span className="text-[26px] font-extrabold tracking-[-.05em]">tono</span>
          <Button asChild variant="ink" size="bar" className="lg:hidden">
            <a href={start}>Write mine</a>
          </Button>
        </header>

        {/* Words */}
        <section className="pt-1 pb-6 lg:self-center lg:pb-24">
          <h1 className="text-[clamp(30px,8.4vw,42px)] leading-[1.05] font-semibold tracking-[-.035em] text-balance lg:text-[clamp(44px,4.5vw,60px)]">
            Your app is always talking. Choose how it sounds.
          </h1>
          <p className="mt-3 max-w-105 text-base leading-normal text-muted-foreground tiny:hidden lg:mt-5 lg:text-[19px]">
            Tono writes the small words in your app, from errors to buttons, all in one voice.
          </p>
          <Button asChild variant="ink" size="hero" className="mt-8 max-lg:hidden">
            <a href={start}>Write mine</a>
          </Button>
        </section>

        {/* The example app, with two more messages floating around it */}
        <section className="relative example lg:-mt-14" aria-label="Example app">
          <div className="absolute inset-x-0 top-0 mx-auto w-full max-w-94 lg:left-0">
            <Phone voice={voice} />
          </div>

          <motion.div layout="position" className="glass absolute top-42 -right-20 w-54 rounded-3xl p-3.5 max-[82rem]:hidden">
            <div className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
              <ReminderIcon className="size-5.5" aria-hidden />
              Reminder
              <span className="ml-auto">now</span>
            </div>
            <p className="mt-2.5 text-[15px] leading-snug font-semibold"><Words text={lines.reminder.title} /></p>
            <p className="mt-0.5 text-sm leading-snug text-[#4b4b56]"><Words text={lines.reminder.body} /></p>
          </motion.div>

          <motion.div layout="position" className="glass absolute top-86 -left-22 w-59 rounded-3xl p-3.5 max-[74rem]:hidden">
            <DraftIcon className="size-6" aria-hidden />
            <p className="mt-2 text-[15px] leading-snug font-semibold"><Words text={lines.remove.title} /></p>
            <p className="mt-0.5 text-sm leading-snug text-[#4b4b56]"><Words text={lines.remove.body} /></p>
          </motion.div>
        </section>
      </div>

      {/* Voice switch */}
      <div className="absolute inset-x-4 bottom-[max(16px,env(safe-area-inset-bottom))] flex justify-center lg:inset-x-0 lg:bottom-6 lg:mx-auto lg:max-w-320 lg:justify-end lg:px-12">
        <div className="max-sm:w-full lg:flex lg:w-150 lg:justify-center">
          <VoiceBar voice={voice} onChange={setVoice} />
        </div>
      </div>
    </main>
  );
}
