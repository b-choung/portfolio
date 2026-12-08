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
            만들어 온 것들만큼이나, 만드는 사람에 대한 이야기도 있습니다.
            호기심이 많은 개발자, 조금은 엉뚱한 창작자, 함께 더 나은 것을 만들고
            싶은 동료. 그 사이 어딘가에 있는 저를 소개합니다.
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
