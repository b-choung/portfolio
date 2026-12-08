type Accent = "butter" | "lavender" | "lime" | "peach";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  /** Use sparingly — most sections stay neutral paper. */
  accent?: Accent;
  /** Vertical rhythm varies with content weight instead of one fixed value. */
  spacing?: "default" | "tight" | "loose";
}

const SPACING = {
  default: "py-24 md:py-32",
  tight: "py-16 md:py-20",
  /** Desktop 96–120 / tablet 72–96 / mobile 56–72 — the About "resume" group. */
  loose: "py-14 md:py-20 lg:py-28",
};

export default function SectionWrapper({
  children,
  className = "",
  accent,
  spacing = "default",
}: SectionWrapperProps) {
  return (
    <section className={`relative ${accent ? `accent-${accent}` : ""}`}>
      <div
        className={`relative px-6 md:px-10 lg:px-16 max-w-300 mx-auto w-full ${SPACING[spacing]} ${className}`}
      >
        {children}
      </div>
    </section>
  );
}
