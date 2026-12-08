import { ReactNode } from "react";

interface ProjectSectionProps {
  eyebrow: string;
  heading: string;
  children?: ReactNode;
  className?: string;
}

/**
 * A body block's heading — eyebrow, a bold heading, and a small hand-drawn
 * "double rule" underneath (two uneven lines, not a single straight divider).
 * Reused across Overview/Challenge/Technical Decisions/etc. so every project
 * body reads with the same rhythm even though the content underneath varies.
 */
export default function ProjectSection({ eyebrow, heading, children, className = "" }: ProjectSectionProps) {
  return (
    <section className={`mb-16 md:mb-20 ${className}`}>
      <p className="font-mono text-[11px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
        {eyebrow}
      </p>
      <h2 className="font-display font-bold text-[26px] sm:text-[32px] md:text-[38px] tracking-tight text-ink">
        {heading}
      </h2>
      <div className="mt-3 mb-8 space-y-1" aria-hidden="true">
        <div className="h-px bg-border w-full" />
        <div className="h-px bg-border w-[92%]" />
      </div>
      {children}
    </section>
  );
}
