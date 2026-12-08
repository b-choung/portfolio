import { Education } from "@/types/education";

const categoryLabel: Record<Education["category"], string> = {
  degree: "학위",
  course: "교육",
  certificate: "자격증",
};

/** Editorial list row — no card. */
export default function EducationItem({ item }: { item: Education }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-5 border-b border-border last:border-0">
      <div>
        <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase mr-2">
          {categoryLabel[item.category]}
        </span>
        <span className="font-display font-semibold text-foreground">{item.title}</span>
        <span className="text-muted-foreground"> — {item.institution}</span>
        {item.description && (
          <p className="text-sm text-muted-foreground mt-1 max-w-xl leading-relaxed">{item.description}</p>
        )}
      </div>
      <span className="font-mono text-xs text-muted-foreground shrink-0">{item.period}</span>
    </div>
  );
}
