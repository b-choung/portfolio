import Doodle from "@/components/common/Doodle";
import HighlightText from "@/components/common/HighlightText";
import { personal } from "@/data/personal";

export default function HeroSection() {
  return (
    <section className="accent-butter relative flex flex-col justify-center min-h-dvh px-6 md:px-20 py-32 overflow-hidden">
      <div className="dot-pattern absolute inset-0 opacity-40 mask-[radial-gradient(ellipse_60%_60%_at_30%_30%,black,transparent)]" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-8">
          <span className="badge-pill">{personal.roles[0]}</span>
          <span
            className="font-hand text-xl text-muted-foreground -rotate-3 inline-block"
            aria-hidden
          >
            {"</>"}
          </span>
        </div>

        <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-3">
          {personal.name} · b-choung
        </p>

        <h1 className="font-display font-bold text-5xl md:text-7xl leading-[1.05] tracking-tight mb-6 max-w-3xl">
          <span className="relative inline-block">
            Professionally
            <Doodle
              variant="underline"
              width={280}
              className="absolute left-0 -bottom-3 w-full h-auto text-butter"
            />
          </span>
          <br />
          curious. <HighlightText>Occasionally wobbly.</HighlightText>
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl mb-2">
          A little bit of code, a little bit of whimsy.
        </p>

        <div className="flex items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center rounded-full bg-primary text-primary-foreground text-sm font-medium px-6 py-3 hover:opacity-90 transition-opacity"
          >
            Explore my work.
          </a>
          <a
            href="/about"
            className="inline-flex items-center rounded-full border border-ink/30 text-sm font-medium px-6 py-3 hover:border-ink hover:bg-muted transition-colors"
          >
            About me.
          </a>
        </div>
      </div>
    </section>
  );
}
