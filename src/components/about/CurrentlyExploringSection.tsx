import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import Doodle from "@/components/common/Doodle";

const EXPLORING = [
  { label: "Creative coding & 3D", accent: "lavender", rotate: "-rotate-2" },
  { label: "AI-assisted development", accent: "butter", rotate: "rotate-1" },
  { label: "Developer experience tooling", accent: "lime", rotate: "-rotate-1" },
] as const;

export default function CurrentlyExploringSection() {
  return (
    <SectionWrapper spacing="tight">
      <div className="flex items-center gap-2 mb-6">
        <Eyebrow>Currently Exploring</Eyebrow>
        <Doodle variant="arrow" width={36} className="text-muted-foreground -rotate-12" />
      </div>
      <div className="flex flex-wrap gap-3">
        {EXPLORING.map(({ label, accent, rotate }) => (
          <span
            key={label}
            className={`accent-${accent} ${rotate} inline-block bg-(--accent-bg) text-ink text-sm font-medium px-3.5 py-2 rounded-lg`}
          >
            {label}
          </span>
        ))}
      </div>
    </SectionWrapper>
  );
}
