import Link from "next/link";
import SectionWrapper from "@/components/common/SectionWrapper";
import Doodle from "@/components/common/Doodle";

export default function AboutPreviewSection() {
  return (
    <SectionWrapper accent="peach" spacing="tight">
      {/* Scribble heading — a small hand-drawn underline under one word */}
      <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-tight text-foreground mb-8">
        More than{" "}
        <span className="relative inline-block">
          just
          <Doodle variant="underline" width={70} className="absolute left-0 -bottom-2 w-full h-auto text-peach" />
        </span>{" "}
        code.
      </h2>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-3xl">
        <p className="text-foreground text-lg leading-relaxed max-w-xl">
          메타버스 서비스부터 AR 어드민까지, 복잡한 요구사항을 명확한 화면으로
          풀어내 온 프론트엔드 개발자입니다. 기술적 역량뿐 아니라 호기심과
          실험적인 태도로 작업하는 과정도 궁금하다면 아래에서 확인해보세요.
        </p>
        <Link
          href="/about"
          className="ink-underline shrink-0 inline-flex items-center gap-1.5 text-sm font-mono tracking-widest uppercase"
        >
          A little about me.
          <Doodle variant="arrow" width={26} className="text-foreground" />
        </Link>
      </div>
    </SectionWrapper>
  );
}
