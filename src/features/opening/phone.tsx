// The example app: one failed payment opened in front of the app's other messages, all in one voice.
import { motion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import SuccessIcon from "~icons/fluent-color/checkmark-circle-24";
import DraftIcon from "~icons/fluent-color/document-edit-24";
import InvoiceIcon from "~icons/fluent-color/receipt-24";
import SeenIcon from "~icons/fluent-color/content-view-24";
import WarningIcon from "~icons/fluent-color/warning-24";
import OnlineIcon from "~icons/fluent-color/cloud-24";
import AddedIcon from "~icons/fluent-color/person-add-24";
import AppsIcon from "~icons/solar/widget-bold";
import SettingsIcon from "~icons/solar/settings-bold";
import SortIcon from "~icons/solar/sort-vertical-linear";
import RetryIcon from "~icons/solar/restart-bold";
import { Avatar, AvatarGroup, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LINES, type Voice } from "./voices";
import { Words } from "./words";

const FACE = "size-6 rounded-[9px] bg-white after:hidden";

/** A small stack of portraits. */
function Faces({ people }: { people: string[] }) {
  return (
    <AvatarGroup className="-space-x-1.5">
      {people.map((person) => (
        <Avatar key={person} className={FACE}>
          <AvatarImage src={`/faces/${person}.svg`} alt="" className="rounded-[9px]" />
        </Avatar>
      ))}
    </AvatarGroup>
  );
}

function StatusBar() {
  return (
    <div className="relative flex h-13 shrink-0 items-center justify-between px-6 pt-1.5 text-[15px] font-semibold" aria-hidden>
      <span>9:41</span>
      <span className="absolute top-2.5 left-1/2 h-7.5 w-26 -translate-x-1/2 rounded-full bg-black">
        <span className="absolute top-2.25 right-2.5 size-3 rounded-full bg-[radial-gradient(circle_at_40%_40%,#3b3f7a,#101018_65%)]" />
      </span>
      <svg viewBox="0 0 66 12" fill="currentColor" className="w-16.5">
        <rect y="7.5" width="3" height="4.5" rx="1" />
        <rect x="4.6" y="5.2" width="3" height="6.8" rx="1" />
        <rect x="9.2" y="2.7" width="3" height="9.3" rx="1" />
        <rect x="13.8" width="3" height="12" rx="1" />
        <path d="M29 2.3c2.3 0 4.400.9 6 2.400l1.100-1.200A10.300 10.300 0 0 0 29 .6c-2.700 0-5.200 1.100-7.100 2.900L23 4.700a8.700 8.700 0 0 1 6-2.400Zm0 3.800c1.300 0 2.500.5 3.400 1.300l1.200-1.200A6.700 6.700 0 0 0 29 4.400c-1.800 0-3.400.7-4.600 1.800l1.200 1.200c.9-.8 2.100-1.300 3.400-1.300Zm2.200 2.600L29 11l-2.200-2.300a3.200 3.200 0 0 1 4.400 0Z" />
        <rect x="42.600" y=".6" width="19" height="10.800" rx="3.300" fill="none" stroke="currentColor" strokeWidth="1.100" opacity=".4" />
        <rect x="44.300" y="2.300" width="15.600" height="7.400" rx="2" />
        <rect x="62.800" y="4" width="1.600" height="4" rx=".8" opacity=".45" />
      </svg>
    </div>
  );
}

interface RowProps {
  icon: ReactNode;
  text: string;
  /** How far the row has faded behind the open message. */
  fade?: string;
  children: ReactNode;
}

/** One line in the list of messages. */
function Row({ icon, text, fade, children }: RowProps) {
  return (
    <div className={cn("flex h-11 items-center gap-2.5 px-4 [&>svg]:size-5.5 [&>svg]:shrink-0", fade)}>
      {icon}
      <span className="min-w-0 flex-1 truncate font-medium">
        <Words text={text} />
      </span>
      <span className="flex shrink-0 items-center text-[13px] font-medium text-faint">{children}</span>
    </div>
  );
}

export function Phone({ voice }: { voice: Voice }) {
  const lines = LINES[voice];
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
    <div className="relative h-205 w-full rounded-[60px] bg-linear-145 from-[#8d8d96] via-[#3b3b42] to-[#77777f] p-[3px] shadow-[0_50px_90px_-30px_rgb(30_30_50/.45),0_18px_36px_-18px_rgb(30_30_50/.3)]">
      <div className="h-full rounded-[57px] bg-black p-2.25">
        <div className="flex h-full flex-col overflow-hidden rounded-[48px] bg-[#f0f0f3] px-2.5">
          <StatusBar />

          {/* App header */}
          <div className="flex h-10 shrink-0 phone:hidden items-center justify-between px-3 text-[#85858f] [&_svg]:size-5.5" aria-hidden>
            <AppsIcon />
            <span className="text-[17px] font-extrabold tracking-tight text-[#bdbdc6]">paidly</span>
            <SettingsIcon />
          </div>

          {/* Invoice */}
          <Card className="mt-2 shrink-0 flex-row items-center gap-3 px-4 py-3 short:hidden phone:mt-0">
            <InvoiceIcon className="size-7" aria-hidden />
            <div className="flex-1 leading-tight">
              <div className="text-[17px] font-semibold">Invoice 014</div>
              <div className="text-[13px] text-muted-foreground">Bisi’s Studio, due Friday</div>
            </div>
            <span className="text-[17px] font-semibold tabular-nums">$850</span>
            <SortIcon className="size-4.5 text-faint" aria-hidden />
          </Card>

          <div className="relative mt-2 h-(--room) shrink-0">
            {/* Everything else the app says, fading behind the open message */}
            <div className="absolute inset-0 overflow-hidden rounded-[26px]">
            <Card className="gap-0 py-1.5">
              <Row icon={<SuccessIcon />} text={lines.paid}>
                <span className="font-semibold text-good">+$600</span>
              </Row>
              <Row icon={<SeenIcon />} text={lines.seen}>
                <Faces people={["bisi", "tunde"]} />
              </Row>
              <Row icon={<DraftIcon />} text={lines.saved} fade="opacity-80 blur-[.6px]">9:20 AM</Row>
              <Row icon={<OnlineIcon />} text={lines.online} fade="opacity-50 blur-[2px]">9:12 AM</Row>
              <Row icon={<AddedIcon />} text={lines.added} fade="opacity-30 blur-[4px]">
                <Faces people={["leo"]} />
              </Row>
              <div className="h-60" />
            </Card>
            </div>

            <div className="absolute inset-x-0 bottom-0">
              {/* Haze that grows toward the open message */}
              <div className="pointer-events-none absolute inset-x-0 bottom-full h-16 bg-linear-to-t from-[#f0f0f3] to-transparent short:h-9" />
              <div className="absolute inset-x-0 top-0 -bottom-4 bg-[#f0f0f3]" />

              {/* The open message */}
              <motion.div
                className="relative overflow-hidden rounded-[26px] bg-white shadow-lift"
                animate={{ height }}
                initial={false}
                transition={{ type: "spring", duration: 0.45, bounce: 0 }}
              >
                <div ref={messageRef} className="p-4" aria-live="polite">
                  <div className="flex items-start gap-2.5">
                    <WarningIcon className="size-6 shrink-0" aria-hidden />
                    <h2 className="flex-1 pt-px text-[17px] leading-snug font-semibold text-balance">
                      <Words text={lines.failed.title} />
                    </h2>
                  </div>
                  <p className="mt-2 text-[15px] leading-normal text-pretty text-[#4b4b56] short:leading-snug">
                    <Words text={lines.failed.body} />
                  </p>
                  <div className="mt-3.5 flex items-center justify-between short:hidden text-[13px] font-medium text-faint">
                    <span>Today, 9:41 AM</span>
                    <span className="rounded-xl bg-voice-tint px-3 py-1.5 font-semibold text-voice transition-colors duration-300">
                      Payments
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Its buttons */}
              <div className="relative mt-2 flex gap-2">
                <Button asChild variant="voice" size="phone" className="flex-1 phone:px-3 phone:text-sm">
                  <span>
                    <RetryIcon aria-hidden />
                    <Words text={lines.failed.main} />
                  </span>
                </Button>
                <Button asChild variant="quiet" size="phone" className="phone:px-3 phone:text-sm">
                  <span>
                    <Words text={lines.failed.other} />
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
