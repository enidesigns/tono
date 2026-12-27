// A small lifelike object from the Icons8 skeuomorphic set.
import { cn } from "@/lib/utils";

interface ObjectIconProps {
  name: string;
  className?: string;
}

export function ObjectIcon({ name, className }: ObjectIconProps) {
  return <img src={`/objects/${name}.png`} alt="" draggable={false} className={cn("size-7 shrink-0 select-none", className)} />;
}
