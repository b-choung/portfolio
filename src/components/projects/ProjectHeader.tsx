interface ProjectHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  intro: string;
}

/** Open, document-style header — no card, no decoration beyond typography. */
export default function ProjectHeader({ id, eyebrow, title, subtitle, intro }: ProjectHeaderProps) {
  return (
    <header className="mb-10 md:mb-14">
      <p className="font-mono text-[11px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground mb-4">
        {eyebrow}
      </p>
      <h1
        className="font-display font-bold text-[42px] sm:text-[48px] md:text-[64px] lg:text-[78px] leading-[1.05] tracking-tight text-ink mb-3"
        style={{ viewTransitionName: `project-title-${id}` } as React.CSSProperties}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="font-display font-bold text-[22px] sm:text-[26px] md:text-[32px] text-ink mb-6">
          {subtitle}
        </p>
      )}
      <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl">{intro}</p>
    </header>
  );
}
