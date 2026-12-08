type Accent = "butter" | "lavender" | "lime" | "peach";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  /** Use sparingly — most sections stay neutral paper. */
  accent?: Accent;
  /** Vertical rhythm varies with content weight instead of one fixed value. */
  spacing?: "default" | "tight" | "loose";
  /** Override just one side's padding (e.g. to tighten the gap between two
   * adjacent sections) without fighting the `spacing` preset's `py-*` class
   * in the cascade — Tailwind utility order in the generated stylesheet
   * isn't the same as class-string order, so composing `py-24` with a later
   * `pt-10` is not reliably one override: whichever rule the build happens
   * to emit last wins, not whichever reads last here. Splitting `spacing`
   * into independent top/bottom classes up front avoids that collision
   * entirely — only one rule per side ever exists. */
  paddingTop?: string;
  paddingBottom?: string;
}

const SPACING_TOP = {
  default: "pt-24 md:pt-32",
  tight: "pt-16 md:pt-20",
  /** Desktop 96–120 / tablet 72–96 / mobile 56–72 — the About "resume" group. */
  loose: "pt-14 md:pt-20 lg:pt-28",
};

const SPACING_BOTTOM = {
  default: "pb-24 md:pb-32",
  tight: "pb-16 md:pb-20",
  loose: "pb-14 md:pb-20 lg:pb-28",
};

export default function SectionWrapper({
  children,
  className = "",
  accent,
  spacing = "default",
  paddingTop,
  paddingBottom,
}: SectionWrapperProps) {
  const topClass = paddingTop ?? SPACING_TOP[spacing];
  const bottomClass = paddingBottom ?? SPACING_BOTTOM[spacing];

  return (
    <section className={`relative ${accent ? `accent-${accent}` : ""}`}>
      <div
        className={`relative px-6 md:px-10 lg:px-16 max-w-300 mx-auto w-full ${topClass} ${bottomClass} ${className}`}
      >
        {children}
      </div>
    </section>
  );
}
