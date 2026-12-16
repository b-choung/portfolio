import { Project } from "@/types/project";
import ProjectBackLink from "../ProjectBackLink";
import ProjectHeader from "../ProjectHeader";
import ProjectMetadata from "../ProjectMetadata";
import ProjectFigure from "../ProjectFigure";
import ProjectSection from "../ProjectSection";
import Image from "next/image";
import ProjectBodyText from "../ProjectBodyText";
import ProjectTakeaway from "../ProjectTakeaway";
import ProjectClosing from "../ProjectClosing";

const ACCENT = "lavender";

/** The flagship case study — deepest of the six. */
export default function TlonaCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="01 / PROFESSIONAL PROJECT"
            title="Metaverse Platform"
            subtitle="Building a world beyond the screen."
            intro={project.longDescription ?? project.description}
          />

          <ProjectMetadata
            items={[
              { label: "Role / Type", value: "Frontend / Professional" },
              { label: "Period", value: project.period },
              { label: "Stack", value: project.techStack.join(" · ") },
            ]}
          />

          <ProjectFigure
            accent={ACCENT}
            caption="Fig. 01"
            src={project.images?.[0]}
            alt={project.title}
            width={1536}
            height={1024}
            className="mb-16 md:mb-20"
          />

          <ProjectSection
            eyebrow="The Foundation"
            heading="From zero to launch."
          >
            <ProjectBodyText lead="정해진 구조가 없는 곳에서, 서비스의 첫 번째 기반을 만들었습니다.">
              프로젝트의 첫 프론트엔드 개발자로 합류해 초기 설계부터 서비스
              출시·운영까지 전반적인 개발을 주도했습니다. 단순히 화면을 구현하는
              것이 아니라, 앞으로 추가될 기능과 서비스의 확장 가능성을 고려한
              개발 구조가 필요했습니다.
              <br />
              <br />
              Next.js를 기반으로 라우팅과 공통 UI 컴포넌트 구조를 설계하고,
              Recoil과 SWR을 활용해 클라이언트 상태와 서버 데이터의 관리 책임을
              분리했습니다. 현재의 요구사항을 충족하면서도 이후의 변경과 확장에
              유연하게 대응할 수 있는 기반을 만드는 데 집중했습니다.
            </ProjectBodyText>

            <Image
              src="https://github.com/user-attachments/assets/f21f4bdb-9f62-467e-9d63-8660d2c89d60"
              unoptimized
              alt="Application(Next.js) 아래로 Routing, State & Data(Recoil, SWR), Shared UI가 나뉘는 구조 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Interaction"
            heading="Making pixels come alive."
          >
            <ProjectBodyText lead="사용자의 선택이 하나의 가상 캐릭터로 완성되기까지.">
              메타버스 서비스의 핵심 경험인 3D 아바타 커스터마이징과 애니메이션
              인터랙션을 구현했습니다. React Three Fiber를 활용해 React의
              선언적인 상태 관리와 Three.js의 3D 렌더링을 연결하고, 사용자의
              선택이 아바타의 외형에 반영되도록 구성했습니다. Ready Player Me
              SDK를 연동해 아바타 생성·편집 플로우를 구축했습니다. 특히 최초
              아바타 생성과 이후 수정 과정에서 반복되는 커스터마이징 기능을 공통
              컴포넌트로 설계해, 동일한 기능을 중복 구현하지 않고 재사용할 수
              있도록 했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/926c44aa-7923-478b-ad26-19e5417dff23"
              unoptimized
              alt="3D 아바타 커스터마이징과 애니메이션 인터랙션을 구현한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
            <Image
              src="https://github.com/user-attachments/assets/81617df0-8be6-488c-9cac-5b7e65026df7"
              unoptimized
              alt="Ready Player Me SDK를 연동해 아바타 생성·편집 플로우를 구축한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Experience"
            heading="Beyond making it work."
          >
            <ProjectBodyText lead="기능이 동작하는 것과 좋은 경험을 제공하는 것은 다르니까.">
              사용자가 서비스를 탐색하고 상호작용하는 과정에서 보다 자연스럽고
              몰입감 있는 경험을 제공하고자 했습니다. Framer Motion과 React
              Spring을 활용해 화면 전환과 다양한 UI 인터랙션을 구현하고, i18next
              기반의 다국어 지원 구조를 구축했습니다. 기획·디자인팀과 함께
              요구사항을 구체화하며, 정해진 화면을 그대로 구현하는 데 그치지
              않고 사용성과 인터랙션을 개선할 수 있는 방향을 고민했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/d069edcf-f68f-4ec4-83ac-6b8905a95a3d"
              unoptimized
              alt="Framer Motion과 React Spring을 활용해 화면 전환과 다양한 UI 인터랙션을 구현하고, i18next 기반의 다국어 지원 구조를 구축한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Operations"
            heading="Making data make sense."
          >
            <ProjectBodyText lead="서비스를 사용하는 사람뿐 아니라, 운영하는 사람을 위한 화면도 만들었습니다.">
              서비스 운영에 필요한 데이터를 효율적으로 확인하고 관리할 수 있도록
              어드민(CMS) 대시보드를 개발했습니다. React Table을 활용해 데이터
              중심의 관리 인터페이스를 구성하고, Chart.js를 통해 숫자와 텍스트로
              이루어진 정보를 시각화했습니다. 운영팀이 필요한 정보를 보다
              직관적으로 파악할 수 있도록 데이터의 표현 방식과 화면 구조를
              고민했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/d7a2d76d-deb7-4878-946c-b69a063f4a94"
              unoptimized
              alt="React Table을 활용해 데이터 중심의 관리 인터페이스를 구성하고, Chart.js를 통해 숫자와 텍스트로 이루어진 정보를 시각화한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Performance"
            heading="Every detail counts."
          >
            <ProjectBodyText lead="어떤 환경에서도 안정적인 경험을 제공하기 위해.">
              3D 콘텐츠와 다양한 인터랙션이 포함된 서비스인 만큼, 시각적
              완성도와 웹 성능 사이의 균형을 중요하게 생각했습니다. 반응형
              레이아웃과 크로스 브라우징 대응으로 다양한 사용자 환경을 고려했고,
              불필요한 리렌더링을 줄이고 이미지·영상을 WebP·WebM 같은 가벼운
              포맷으로 바꿔 로딩 부담을 낮췄습니다. 그 결과 Lighthouse
              Performance 점수 평균 90점 이상을 달성하며, 기능 구현뿐 아니라
              서비스의 전반적인 품질을 관리했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/265ccf96-2c20-4259-acdf-57abed9d5870"
              unoptimized
              alt="반응형 레이아웃과 크로스 브라우징 대응을 통해 다양한 사용자 환경을 고려하고, 지속적인 퍼포먼스 최적화를 진행한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Collaboration"
            heading="From one to a team."
          >
            <ProjectBodyText lead="혼자 만들던 코드에서, 함께 만들어가는 코드로.">
              1인 프론트엔드 체제로 시작한 프로젝트는 이후 4명의 개발자가
              함께하는 팀으로 성장했습니다. 개발자가 늘어날수록 개인의 이해와
              판단에만 의존하지 않는 개발 환경이 중요해졌습니다. 개발 가이드와
              기술적 의사결정을 문서화하고, 새로운 기술 도입을 위한 PoC와 코드
              리뷰를 진행했습니다. 기획·디자인팀과의 협업에서는 요구사항을
              구체적인 기술 스펙으로 전환하며 직군 간의 이해를 연결했습니다.
              좋은 코드를 작성하는 것에서 한 걸음 더 나아가, 팀원들이 함께
              이해하고 발전시킬 수 있는 코드와 개발 환경을 만드는 데
              집중했습니다.
              <br />
              <br />
              신규 합류자 3명의 온보딩은 이해(구조와 설계 의도 설명), 실습(예시
              과제와 리뷰), 적용(첫 실무 과제 함께 진행)의 3단계로 설계했고, 세
              명 모두 약 한 달 만에 기능을 독립적으로 맡게 됐습니다. 이후에는
              먼저 합류한 구성원이 다음 합류자의 리뷰와 온보딩을 맡으며, 배운
              사람이 다시 가르치는 구조가 자리 잡았습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/f906bd5a-dd6f-4815-968a-8f0cf6c9b027"
              unoptimized
              alt="개발자가 늘어날수록 개인의 이해와 판단에만 의존하지 않는 개발 환경을 위해 개발 가이드와 기술적 의사결정을 문서화하고, 새로운 기술 도입을 위한 PoC와 코드 리뷰를 진행한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            <p>
              처음에는 서비스를 어떻게 구현할 것인지 고민했습니다. 시간이
              지나면서 어떻게 더 나은 구조를 만들고, 어떻게 사용자 경험을
              개선하며, 어떻게 다른 개발자와 함께 발전시킬 수 있을지를 고민하게
              되었습니다. 서비스의 시작부터 출시와 운영, 그리고 팀의 성장까지
              경험하며 개발자의 역할이 기능을 구현하는 데서 끝나지 않는다는 것을
              배웠습니다.
            </p>
            <p>
              좋은 코드는 현재의 문제를 해결하는 동시에 다음 변화를 위한 여지를
              남겨야 한다는 것. 그리고 좋은 개발 환경은 혼자 잘하는 것보다 함께
              잘할 수 있도록 만들어져야 한다는 것.
            </p>
            <p>
              이 프로젝트는 지금의 제 개발 방식과 가치관을 형성하는 데 가장 큰
              영향을 준 경험입니다.
            </p>
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
