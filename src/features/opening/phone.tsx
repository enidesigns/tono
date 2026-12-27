// The example app: one problem opened in front of the app's other messages, all in one voice.
import { motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import AppsIcon from "~icons/solar/widget-bold";
import MoreIcon from "~icons/solar/menu-dots-bold";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ObjectIcon } from "@/components/ui/object-icon";
import { cn } from "@/lib/utils";
import type { AppExample, Lines } from "./types";
import { Words } from "./words";

/** How far each line has faded behind the open message. */
const FADES = ["", "", "opacity-75 blur-[.7px]", "opacity-45 blur-[2.5px]"];

function StatusBar() {
  return (
    <div className="relative flex h-13 shrink-0 items-center justify-between px-6 pt-1.5 text-[15px] font-semibold" aria-hidden>
      <span>9:41</span>
      <span className="absolute top-2.5 left-1/2 h-7.5 w-26 -translate-x-1/2 rounded-full bg-black">
        <span className="absolute top-2.25 right-2.5 size-3 rounded-full bg-[#1c1d33]" />
      </span>
      <svg viewBox="0 0 66 12" fill="currentColor" className="w-16.5">
        <rect y="7.5" width="3" height="4.5" rx="1" />
        <rect x="4.6" y="5.2" width="3" height="6.8" rx="1" />
        <rect x="9.2" y="2.7" width="3" height="9.3" rx="1" />
        <rect x="13.8" width="3" height="12" rx="1" />
        <path d="M29 2.3c2.3 0 4.4.9 6 2.4l1.1-1.2A10.3 10.3 0 0 0 29 .6c-2.7 0-5.2 1.1-7.1 2.9L23 4.7a8.7 8.7 0 0 1 6-2.4Zm0 3.8c1.3 0 2.500.5 3.400 1.300l1.200-1.200A6.700 6.700 0 0 0 29 4.400c-1.800 0-3.400.7-4.600 1.800l1.200 1.200c.9-.8 2.100-1.300 3.400-1.300Zm2.200 2.600L29 11l-2.200-2.300a3.200 3.200 0 0 1 4.400 0Z" />
        <rect x="42.6" y=".6" width="19" height="10.8" rx="3.3" fill="none" stroke="currentColor" strokeWidth="1.1" opacity=".4" />
        <rect x="44.3" y="2.3" width="15.6" height="7.4" rx="2" />
        <rect x="62.8" y="4" width="1.6" height="4" rx=".8" opacity=".45" />
      </svg>
    </div>
  );
}

interface PhoneProps {
  app: AppExample;
  lines: Lines | null;
}

export function Phone({ app, lines }: PhoneProps) {
  // The open message changes height with each voice, so its real height is measured and eased to.
  const messageRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  useLayoutEffect(() => {
    const element = messageRef.current;
    if (!element) return;
    const watcher = new ResizeObserver(() => setHeight(element.offsetHeight));
    watcher.observe(element);
    return () => watcher.disconnect();
  }, []);

  return (
    <div className="h-205 w-full rounded-[60px] bg-black p-3 shadow-phone">
      <div className="flex h-full flex-col overflow-hidden rounded-[48px] bg-[#f0f0f3] px-2.5">
        <StatusBar />

        {/* App header */}
        <div className="flex h-10 shrink-0 items-center justify-between px-3 text-[#85858f] [&_svg]:size-5.5" aria-hidden>
          <AppsIcon />
          <span className="text-[17px] font-extrabold tracking-tight text-[#b4b4be]">{app.brand}</span>
          <MoreIcon />
        </div>

        {/* What the app is about */}
        <Card className="mt-2 h-18 shrink-0 flex-row items-center gap-3 px-3.5 py-0">
          <motion.span key={app.icon} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25 }}>
            <ObjectIcon name={app.icon} className="size-11" />
          </motion.span>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-[17px] font-semibold">{app.card.title}</div>
            <div className="mt-0.5 truncate text-[13px] text-muted-foreground">{app.card.note}</div>
          </div>
          <span className="text-[17px] font-semibold tabular-nums">{app.card.end}</span>
        </Card>

        <div className="mt-2 flex max-h-(--room) shrink-0 flex-col">
          {/* Everything else the app says, fading behind the open message */}
          <Card className="min-h-0 shrink justify-start gap-0 pt-1.5 pb-5">
            {app.rows.map((row, index) => (
              <div key={index} className={cn("flex h-11.5 shrink-0 items-center phone:text-sm gap-2.5 pr-4 pl-3.5", FADES[index])}>
                <ObjectIcon name={row.icon} />
                <span className="min-w-0 flex-1 truncate font-medium">
                  <Words text={lines?.rows[index]} bar={index % 2 ? "w-28" : "w-40"} />
                </span>
                <span className="shrink-0 text-[13px] font-medium text-[#767680]">{row.end}</span>
              </div>
            ))}
          </Card>

          <div className="relative -mt-4 shrink-0">
            {/* The open message */}
            <motion.div
              className="relative overflow-hidden rounded-[26px] bg-white shadow-lift"
              animate={{ height }}
              initial={false}
              transition={{ type: "spring", duration: 0.45, bounce: 0 }}
            >
              <div ref={messageRef} className="p-4" aria-live="polite" aria-busy={!lines}>
                <div className="flex items-start gap-2.5">
                  <ObjectIcon name="error" className="-mt-0.5" />
                  <h2 className="flex-1 text-[17px] leading-snug font-semibold text-balance">
                    <Words text={lines?.failed.title} bar="w-48" />
                  </h2>
                </div>
                <p className="mt-2 text-[15px] leading-normal text-[#4b4b56]">
                  <Words text={lines?.failed.body} bar="w-full" />
                </p>
              </div>
            </motion.div>

            {/* Its buttons */}
            <div className="relative mt-2 flex gap-2">
              <Button asChild variant="voice" size="phone" className="min-w-0 flex-1 px-3">
                <span>
                  <span className="truncate"><Words text={lines?.failed.main} bar="w-20" /></span>
                </span>
              </Button>
              <Button asChild variant="quiet" size="phone">
                <span><Words text={lines?.failed.other} bar="w-12" /></span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
