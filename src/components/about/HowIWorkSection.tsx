import Image from "next/image";
import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";
import WorkPrincipleCard from "./WorkPrincipleCard";
import { Accent } from "@/types/accent";

interface WorkPrinciple {
  id: string;
  step: string;
  title: string;
  description: string;
  background: Accent;
  illustration: string;
}

const WORK_PRINCIPLES: WorkPrinciple[] = [
  {
    id: "ask-why",
    step: "01",
    title: "Ask why.",
    description:
      "주어진 요구사항을 그대로 구현하기 전에, 어떤 문제를 해결하려는 것인지 먼저 이해합니다.",
    background: "butter",
    illustration: "/images/about/how-i-work/ask-why.svg",
  },
  {
    id: "make-it-clear",
    step: "02",
    title: "Make it clear.",
    description:
      "복잡한 문제를 작은 단위로 나누고, 함께 일하는 사람이 이해할 수 있는 구조로 정리합니다.",
    background: "lavender",
    illustration: "/images/about/how-i-work/make-it-clear.svg",
  },
  {
    id: "build-with-care",
    step: "03",
    title: "Build with care.",
    description:
      "현재의 요구사항을 충족하면서도 다음 변화에 유연하게 대응할 수 있는 코드를 작성합니다.",
    background: "lime",
    illustration: "/images/about/how-i-work/build-with-care.svg",
  },
  {
    id: "make-it-better",
    step: "04",
    title: "Make it better.",
    description:
      "구현을 끝으로 생각하지 않습니다. 결과를 검토하고 피드백을 통해 더 나은 방법을 찾아갑니다.",
    background: "peach",
    illustration: "/images/about/how-i-work/make-it-better.svg",
  },
];

/**
 * Sits between "A few things about me" (personality) and "A note to
 * myself" (values) — the middle beat of that story: how curiosity
 * actually turns into shipped work. One repeating process shown as four
 * steps, not four unrelated personality traits (that's ThingsAboutMe's
 * job already) — see docs/DESIGN_SYSTEM.md's Section Heading Variation.
 */
export default function HowIWorkSection() {
  return (
    <SectionWrapper spacing="tight">
      <header className="mb-10 md:mb-12">
        <div className="flex items-center gap-4 mb-5">
          <Eyebrow className="shrink-0">HOW I WORK</Eyebrow>
          <div className="h-px bg-border flex-1" aria-hidden="true" />
          <Image
            src="/images/about/how-i-work/sparkle-butter.svg"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="w-6 md:w-7 h-auto shrink-0 pointer-events-none"
          />
        </div>

        <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-ink mb-3">
          A little method to{" "}
          <span className="relative inline-block">
            my curiosity.
            <Image
              src="/images/about/how-i-work/underline-lavender.svg"
              alt=""
              aria-hidden="true"
              width={220}
              height={14}
              className="absolute left-0 -bottom-1.5 w-full h-auto pointer-events-none"
            />
          </span>
        </h2>

        <p className="text-muted-foreground text-base max-w-md">
          호기심에서 시작하지만, 결과는 구체적으로.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {WORK_PRINCIPLES.map((item) => (
          <WorkPrincipleCard key={item.id} {...item} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-2.5 mt-8 md:mt-10">
        <Image
          src="/images/about/how-i-work/arrow-loop.svg"
          alt=""
          aria-hidden="true"
          width={100}
          height={60}
          className="w-12 md:w-13 h-auto pointer-events-none"
        />
        <p className="font-hand text-muted-foreground text-2xl md:text-[26px]">
          Not always linear. Always learning.
        </p>
      </div>
    </SectionWrapper>
  );
}
