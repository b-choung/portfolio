import { Experience } from "@/types/experience";

/** Document-style timeline row — the dot/line is the only "device"; no card. */
export default function ExperienceItem({
  item,
  isLast,
}: {
  item: Experience;
  isLast: boolean;
}) {
  return (
    <div className="flex gap-6">
      <div className="flex flex-col items-center">
        <div
          className="w-3 h-3 rounded-full border-2 border-foreground mt-1.5 shrink-0"
          style={item.current ? { background: "var(--foreground)" } : {}}
        />
        {!isLast && <div className="w-px flex-1 bg-border mt-2" />}
      </div>

      <div className={`flex-1 ${isLast ? "" : "pb-10"}`}>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
          <h3 className="font-display font-semibold text-xl text-foreground">
            {item.company}{" "}
            <span className="font-sans font-normal text-base text-muted-foreground">— {item.role}</span>
          </h3>
          <span className="font-mono text-xs text-muted-foreground tracking-widest shrink-0">
            {item.current && "재직 중 · "}
            {item.period}
          </span>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-2 max-w-xl">{item.description}</p>

        {item.techStack && <p className="text-sm text-muted-foreground">{item.techStack.join(" · ")}</p>}
      </div>
    </div>
  );
}
