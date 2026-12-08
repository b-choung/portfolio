import { SkillCategory } from "@/types/skill";

/** Editorial list row — no card, no per-skill chips. */
export default function SkillGroup({ category }: { category: SkillCategory }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-8 py-5 border-b border-border last:border-0">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground sm:w-36 shrink-0">
        {category.label}
      </p>
      <p className="text-foreground leading-relaxed">{category.skills.join(" · ")}</p>
    </div>
  );
}
