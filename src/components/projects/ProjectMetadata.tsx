interface MetaItem {
  label: string;
  value: string;
}

/** Editorial metadata row — plain labeled values between two thin rules,
 * never individual cards. */
export default function ProjectMetadata({ items }: { items: MetaItem[] }) {
  return (
    <div className="flex flex-wrap gap-x-12 gap-y-5 py-6 border-t border-b border-border mb-10">
      {items.map((item) => (
        <div key={item.label} className="min-w-[140px]">
          <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted-foreground mb-1.5">
            {item.label}
          </p>
          <p className="text-ink">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
