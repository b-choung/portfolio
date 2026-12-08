import { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

/**
 * A small caption line — plain text, not a pill/badge. Used optionally and
 * placed differently per section (see each section's own heading markup) so
 * sections don't all share one eyebrow+heading+description recipe.
 */
export default function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p className={`font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground ${className}`}>
      {children}
    </p>
  );
}
