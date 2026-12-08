import SectionWrapper from "@/components/common/SectionWrapper";
import Eyebrow from "@/components/common/Eyebrow";

const THINGS = [
  {
    heading: "I make things happen.",
    detail: [
      "정해진 길이 없다면 직접 길을 만들어 봅니다. 서비스의 첫 구조를 설계하는 일부터",
      "일상의 작은 불편함을 해결하는 도구까지 생각에 머무르기보다 실제로 작동하는 무언가를 만드는 편입니다.",
    ],
  },
  {
    heading: "I notice the little things.",
    detail: [
      "어색한 인터랙션, 불필요하게 복잡한 과정, 읽기 어려운 코드. 무심코 지나치기 쉬운 작은 것들이 자꾸 눈에 들어옵니다.",
      "기능이 동작하는 것에서 한 걸음 더 나아가, 어떻게 보이고 느껴지고 사용되는지를 고민합니다.",
    ],
  },
  {
    heading: "I follow the what-ifs.",
    detail: [
      "‘만약 이렇게 해보면 어떨까?’라는 생각을 그냥 흘려보내지 못합니다. 작은 호기심이 새로운 프로젝트가 되기도 하고,",
      "엉뚱한 실험이 예상치 못한 배움으로 이어지기도 합니다. 때로는 재미있다는 이유만으로도 충분합니다.",
    ],
  },
  {
    heading: "I leave things a little better.",
    detail: [
      "복잡한 문제를 풀어내는 것만큼이나 그 해결책을 다른 사람도 이해할 수 있도록 만드는 일을 중요하게 생각합니다.",
      "제가 지나간 코드와 작업 환경이 이전보다 조금 더 명확하고, 편안하고, 다루기 쉬워졌으면 좋겠습니다.",
    ],
  },
];

export default function ThingsAboutMeSection() {
  return (
    <SectionWrapper spacing="tight">
      <Eyebrow className="mb-8">A few things about me</Eyebrow>
      <div className="max-w-3xl space-y-10">
        {THINGS.map((item) => (
          <div key={item.heading}>
            <h3 className="font-display font-semibold text-2xl md:text-3xl text-foreground mb-2">
              {item.heading}
            </h3>
            {item.detail.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
