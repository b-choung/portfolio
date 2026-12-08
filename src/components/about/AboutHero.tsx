import SectionWrapper from "@/components/common/SectionWrapper";
import AboutPortrait from "./AboutPortrait";
import { personal } from "@/data/personal";

export default function AboutHero() {
  return (
    <SectionWrapper accent="butter" spacing="tight">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <h1 className="font-display font-semibold text-5xl md:text-6xl tracking-tight text-foreground mb-6">
            Hello, I&apos;m a<br />
            curious maker.
          </h1>
          <p className="text-muted-foreground text-lg mb-6">
            A little bit of code, a little bit of whimsy.
          </p>
          <p className="text-foreground text-md leading-relaxed max-w-xl">
            좋은 질문 하나가 재미있는 무언가의 시작이라고 믿습니다.
            <br />
            <br />
            ‘왜 이렇게 동작할까?’, ‘조금 더 나은 방법은 없을까?’, 때로는 ‘이런
            것도 만들어 볼 수 있지 않을까?’라는 질문에서 출발하는 프론트엔드
            개발자입니다.
            <br />
            <br />
            복잡한 문제에서 질서를 찾고, 막연한 아이디어에 구체적인 형태를
            부여하는 일을 좋아합니다. 작은 불편함을 발견하면 직접 해결책을
            만들어 보고, 새로운 기술을 만나면 저만의 방식으로 실험해 봅니다.
            그렇게 시작된 호기심이 누군가에게 유용한 경험으로 이어질 때 가장 큰
            즐거움을 느낍니다.
            <br />
            <br />
            코드는 견고하게, 생각은 유연하게. 함께 일하는 사람에게는 명확함을,
            사용하는 사람에게는 편안함을, 만드는 과정에는 작은 장난기를 더하고
            싶습니다.
          </p>
        </div>
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <AboutPortrait />
        </div>
      </div>
    </SectionWrapper>
  );
}
