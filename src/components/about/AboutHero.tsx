import SectionWrapper from "@/components/common/SectionWrapper";
import AboutPortrait from "./AboutPortrait";
import { personal } from "@/data/personal";

export default function AboutHero() {
  return (
    <SectionWrapper accent="butter" spacing="tight">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <h1 className="font-display font-semibold text-5xl md:text-6xl tracking-tight text-foreground mb-6">
            Hello, I&apos;m a curious maker.
          </h1>
          <p className="text-muted-foreground text-lg mb-6">
            A little bit of code, a little bit of whimsy.
          </p>
          <p className="text-foreground text-lg leading-relaxed max-w-xl">
            {personal.bio.split("\n").join(" ")} 메타버스 서비스 초기 설계부터
            출시·운영까지 경험하며 공통 컴포넌트와 프론트엔드 구조를 설계해왔고,
            기획·디자인 직군과의 협업 속에서 문제를 구체적인 화면으로
            풀어내는 과정을 즐깁니다.
          </p>
        </div>
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <AboutPortrait />
        </div>
      </div>
    </SectionWrapper>
  );
}
