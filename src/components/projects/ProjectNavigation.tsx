import ViewTransitionLink from "@/components/common/ViewTransitionLink";

interface ProjectNavigationProps {
  nextLabel: string;
  nextHref: string;
}

/** The entire row is the link — a thin-ruled "UP NEXT" block, not a card. */
export default function ProjectNavigation({ nextLabel, nextHref }: ProjectNavigationProps) {
  return (
    <ViewTransitionLink
      href={nextHref}
      className="group block border-t border-b border-border py-8 mb-16 md:mb-20"
    >
      <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted-foreground mb-2">UP NEXT</p>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display font-bold text-2xl md:text-3xl text-ink">{nextLabel}</h3>
        <span className="proj-next-arrow text-2xl text-ink" aria-hidden="true">
          →
        </span>
      </div>
    </ViewTransitionLink>
  );
}
