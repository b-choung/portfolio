import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";

const THINGS = [
  {
    heading: "I build things.",
    detail:
      "메타버스 서비스 '틀로나'의 초기 구조 설계부터 출시·운영까지 프론트엔드를 단독으로 책임졌습니다.",
  },
  {
    heading: "I think visually.",
    detail:
      "React Three Fiber 기반 3D 아바타 커스터마이징과 인터랙션을 직접 구현했습니다.",
  },
  {
    heading: "I stay curious.",
    detail:
      "Claude AI와 함께 바이브 코딩으로 미니앱 모음, 채용 공고 트래커 같은 개인 프로젝트를 만들어봅니다.",
  },
  {
    heading: "I enjoy figuring things out.",
    detail:
      "자바 기반의 복잡한 어드민을 React로 리뉴얼하며 낡은 코드베이스의 문제를 구조부터 다시 풀었습니다.",
  },
];

export default function ThingsAboutMeSection() {
  return (
    <SectionWrapper spacing="tight">
      <Eyebrow className="mb-8">A few things about me</Eyebrow>
      <div className="max-w-2xl space-y-10">
        {THINGS.map((item) => (
          <div key={item.heading}>
            <h3 className="font-display font-semibold text-2xl md:text-3xl text-foreground mb-2">
              {item.heading}
            </h3>
            <p className="text-muted-foreground leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
