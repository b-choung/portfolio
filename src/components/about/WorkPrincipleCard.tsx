import Image from "next/image";
import { Accent } from "@/types/accent";

interface WorkPrincipleCardProps {
  step: string;
  title: string;
  description: string;
  background: Accent;
  illustration: string;
}

/** One step in the HowIWorkSection grid — a flat pastel block, a hand-drawn
 * illustration, and a step number, not a clickable UI card. */
export default function WorkPrincipleCard({
  step,
  title,
  description,
  background,
  illustration,
}: WorkPrincipleCardProps) {
  return (
    <div className={`accent-${background} bg-(--accent-bg) rounded-2xl p-7 md:p-8`}>
      <div className="flex items-start justify-between mb-5 md:mb-6">
        <Image
          src={illustration}
          alt=""
          aria-hidden="true"
          width={100}
          height={100}
          className="w-12 sm:w-14 md:w-18 h-auto pointer-events-none"
        />
        <p className="font-mono text-[11px] text-muted-foreground">{step} / 04</p>
      </div>
      <h3 className="font-display font-bold text-2xl md:text-[26px] text-ink mb-2">{title}</h3>
      <p className="text-ink text-[15px] md:text-base leading-[1.7]">{description}</p>
    </div>
  );
}
