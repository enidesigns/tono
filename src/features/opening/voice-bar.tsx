// The glass bar that picks a voice. Arrow keys move between voices.
import { motion } from "motion/react";
import { RadioGroup } from "radix-ui";
import type { ComponentType, SVGProps } from "react";
import WarmIcon from "~icons/fluent-color/heart-24";
import DirectIcon from "~icons/fluent-color/send-24";
import ProfessionalIcon from "~icons/fluent-color/briefcase-24";
import DetailedIcon from "~icons/fluent-color/book-open-24";
import { cn } from "@/lib/utils";
import { LINES, VOICES, type Voice } from "./voices";

const ICONS: Record<Voice, ComponentType<SVGProps<SVGSVGElement>>> = {
  warm: WarmIcon,
  professional: ProfessionalIcon,
  direct: DirectIcon,
  detailed: DetailedIcon,
};

interface VoiceBarProps {
  voice: Voice;
  onChange: (voice: Voice) => void;
  className?: string;
}

export function VoiceBar({ voice, onChange, className }: VoiceBarProps) {
  return (
    <RadioGroup.Root
      value={voice}
      onValueChange={(next) => onChange(next as Voice)}
      aria-label="Voice"
      orientation="horizontal"
      className={cn("glass flex rounded-[28px] p-1.5", className)}
    >
      {VOICES.map((option) => {
        const Icon = ICONS[option];
        const isChosen = option === voice;
        return (
          <RadioGroup.Item
            key={option}
            value={option}
            className={cn(
              "relative flex h-13 items-center gap-2 rounded-[22px] px-4 text-[15px] font-semibold whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-voice max-sm:h-15 max-sm:flex-1 max-sm:flex-col max-sm:justify-center max-sm:gap-1 max-sm:px-1 max-sm:text-[13px]",
              isChosen ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isChosen && (
              <motion.span
                layoutId="chosen-voice"
                className="absolute inset-0 rounded-[22px] bg-white shadow-card"
                transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}
              />
            )}
            <Icon className="relative size-5.5" aria-hidden />
            <span className="relative">{LINES[option].name}</span>
          </RadioGroup.Item>
        );
      })}
    </RadioGroup.Root>
  );
}
