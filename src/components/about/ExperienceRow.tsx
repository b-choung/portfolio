import { Experience } from "@/types/experience";

const EMPLOYMENT_LABEL: Record<Experience["employmentType"], string> = {
  "full-time": "Full-time",
  internship: "Internship",
};

/**
 * One editorial timeline row — a 28/72 split (period+type / role+details),
 * stacked on mobile. No card, no dot-and-line timeline; the thin divider
 * between rows is the only structural device.
 */
export default function ExperienceRow({
  item,
  isLast,
}: {
  item: Experience;
  isLast: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-[minmax(0,28%)_1fr] gap-3 sm:gap-8 py-8 ${
        isLast ? "" : "border-b border-border"
      }`}
    >
      <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-3">
        <span className="font-mono text-xs text-muted-foreground tracking-wide">
          {item.period}
          {item.current && " · 재직 중"}
        </span>
        <span
          className={`inline-block text-[10px] font-mono tracking-wide uppercase px-2 py-0.5 text-ink ${
            item.employmentType === "full-time" ? "bg-lime" : "bg-muted"
          }`}
        >
          {EMPLOYMENT_LABEL[item.employmentType]}
        </span>
      </div>

      <div>
        <h3 className="font-display font-semibold text-xl text-ink mb-1">
          {item.role}
        </h3>
        <p className="pb-4 font-sans font-semibold text-base text-muted-foreground">
          {item.company}
        </p>
        <p className="text-muted-foreground leading-relaxed mb-2 max-w-full">
          {item.description}
        </p>
        <ul>
          {item.did.map((didItem, i) => (
            <li
              key={i}
              className="text-muted-foreground text-sm leading-relaxed mb-1"
            >
              · {didItem}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
