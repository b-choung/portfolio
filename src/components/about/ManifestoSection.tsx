import Doodle from "@/components/common/Doodle";

/**
 * The page's one big visual pause — full-bleed pastel band, not a card.
 * Intentionally the only centered, oversized moment on this page.
 */
export default function ManifestoSection() {
  return (
    <section className="accent-peach bg-(--accent-bg) py-24 md:py-32 px-6 md:px-10 lg:px-16">
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-display font-semibold text-4xl md:text-6xl leading-tight tracking-tight text-ink">
          Stay curious.
          <br />
          Make things.
          <br />
          Leave room for whimsy.
        </p>
        <Doodle variant="star" width={28} className="text-ink/40 mt-8 mx-auto" />
      </div>
    </section>
  );
}
