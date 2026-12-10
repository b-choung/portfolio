import type { Metadata } from "next";
import Eyebrow from "@/components/common/Eyebrow";
import DoodleUnderline from "@/components/common/DoodleUnderline";
import DoodleCapsuleLink from "@/components/common/DoodleCapsuleLink";
import DoodleCurvedArrow from "@/components/common/DoodleCurvedArrow";
import DoodleSparkle from "@/components/common/DoodleSparkle";
import { personal } from "@/data/personal";

export const metadata: Metadata = {
  title: `Page not found | ${personal.name}`,
};

// "404" stays a small mono caption — oversized decorative numbers are an
// anti-pattern (DESIGN_SYSTEM §11). The headline borrows the "wobbly" slogan;
// peach marks the error state.
export default function NotFound() {
  return (
    <main className="flex-1 flex items-center px-5 md:px-12 lg:px-16 pt-10 pb-24 md:pt-16 md:pb-36">
      <div className="w-full max-w-[760px] mx-auto">
        <Eyebrow>404 · Page not found</Eyebrow>

        <h1 className="mt-6 font-display font-bold text-[36px] sm:text-5xl md:text-[64px] leading-[1.08] tracking-tight text-ink">
          This page got a little{" "}
          <span className="relative inline-block">
            wobbly.
            <DoodleUnderline
              color="var(--peach)"
              className="absolute left-0 -bottom-2 w-full h-3 md:h-4"
            />
            <DoodleSparkle
              size={26}
              color="var(--peach)"
              className="absolute top-0 -right-8 md:-right-10 rotate-12"
            />
          </span>
        </h1>

        <p className="mt-8 max-w-[520px] text-base md:text-lg leading-[1.7] text-muted-foreground break-keep">
          찾으시는 페이지가 없거나 주소가 바뀌었어요.
          <br />
          홈으로 돌아가서 다른 작업을 둘러봐 주세요.
        </p>

        <div className="mt-12 flex items-center gap-4">
          <DoodleCapsuleLink
            href="/"
            fill="var(--butter)"
            stroke="var(--ink)"
            contentClassName="px-7 py-3.5 text-[13px] font-bold tracking-[0.1em]"
          >
            Back to the good stuff.
          </DoodleCapsuleLink>
          <DoodleCurvedArrow
            width={56}
            className="hidden sm:block -scale-x-100 -translate-y-12"
          />
        </div>
      </div>
    </main>
  );
}
