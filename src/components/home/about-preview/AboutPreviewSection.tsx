import SectionWrapper from "@/components/common/SectionWrapper";
import DoodleBrushHighlight from "@/components/common/DoodleBrushHighlight";
import DoodleAccentMarks from "@/components/common/DoodleAccentMarks";
import DoodleSparkle from "@/components/common/DoodleSparkle";
import DoodleCurvedArrow from "@/components/common/DoodleCurvedArrow";
import DoodleCapsuleLink from "@/components/common/DoodleCapsuleLink";

export default function AboutPreviewSection() {
  return (
    <SectionWrapper spacing="tight" paddingBottom="pb-10 md:pb-12">
      <div className="flex flex-col md:flex-row md:items-end gap-10 md:gap-8">
        <div className="md:w-[60%]">
          <h2 className="font-display font-bold text-[34px] sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.1] tracking-tight text-ink mb-6 md:mb-8">
            More than{" "}
            <span className="relative inline-block">
              <DoodleBrushHighlight color="var(--butter)">
                just code.
              </DoodleBrushHighlight>
            </span>
          </h2>

          <p className="text-ink text-base md:text-lg leading-[1.75] max-w-[620px]">
            메타버스 서비스부터 AR 어드민까지, 복잡한 요구사항을 명확한 화면으로
            풀어내 온 프론트엔드 개발자입니다. 기술적 역량뿐 아니라 호기심과
            실험적인 태도로 작업하는 과정도 궁금하다면 아래에서 확인해보세요.
          </p>
        </div>

        <div className="md:w-[40%] flex md:justify-end">
          <div className="relative inline-block pt-8 pr-6">
            <DoodleCurvedArrow width={56} className="absolute -top-6 left-0" />
            <DoodleCapsuleLink
              href="/about"
              fill="var(--lavender)"
              stroke="var(--lavender-stroke)"
              contentClassName="px-8 py-3.5 text-[13px] font-semibold tracking-[0.12em]"
            >
              A little about me.
              <span aria-hidden="true">→</span>
            </DoodleCapsuleLink>
            <DoodleSparkle className="absolute -top-3 -right-2" size={24} />
            <DoodleAccentMarks
              className="hidden sm:block absolute -top-7 -right-7 w-5 h-4"
              rotate={8}
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
