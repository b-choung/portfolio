import { Accent } from "@/types/accent";

interface GalleryItem {
  name: string;
  description: string;
  accent: Accent;
}

/** A small gallery of real, shipped items — no surrounding card border, just
 * a flat color swatch (never a fabricated screenshot) + name + one line. */
export default function ProjectGallery({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
      {items.map((item) => (
        <div key={item.name}>
          <div
            className={`accent-${item.accent} bg-(--accent-bg) aspect-[4/3] rounded-[4px] flex items-center justify-center mb-3`}
            aria-hidden="true"
          >
            <span className="font-display font-bold text-3xl text-ink/70">{item.name.charAt(0)}</span>
          </div>
          <h4 className="font-display font-semibold text-ink mb-1">{item.name}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
