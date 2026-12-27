// The bar that picks a voice. Arrow keys move between voices.
import { motion } from "motion/react";
import { RadioGroup } from "radix-ui";
import { ObjectIcon } from "@/components/ui/object-icon";
import { cn } from "@/lib/utils";
import { VOICE_LOOKS, VOICES, type Voice } from "./types";

interface VoiceBarProps {
  voice: Voice;
  onChange: (voice: Voice) => void;
}

export function VoiceBar({ voice, onChange }: VoiceBarProps) {
  return (
    <RadioGroup.Root
      value={voice}
      onValueChange={(next) => onChange(next as Voice)}
      aria-label="Voice"
      orientation="horizontal"
      className="glass flex rounded-[28px] p-1.5 phone:w-full"
    >
      {VOICES.map((option) => (
        <RadioGroup.Item
          key={option}
          value={option}
          className={cn(
            "relative flex h-14 items-center gap-2 rounded-[22px] pr-4.5 pl-3 text-[15px] font-semibold whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-foreground phone:h-17 phone:flex-1 phone:flex-col phone:justify-center phone:gap-0.5 phone:px-1 phone:text-[13px]",
            option === voice ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option === voice && (
            <motion.span
              layoutId="chosen-voice"
              className="absolute inset-0 rounded-[22px] bg-white shadow-card"
              transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}
            />
          )}
          <ObjectIcon name={VOICE_LOOKS[option].icon} className="relative size-8" />
          <span className="relative">{VOICE_LOOKS[option].name}</span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
