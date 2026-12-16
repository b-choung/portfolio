import { Project } from "@/types/project";
import ProjectBackLink from "../ProjectBackLink";
import ProjectHeader from "../ProjectHeader";
import ProjectMetadata from "../ProjectMetadata";
import ProjectFigure from "../ProjectFigure";
import ProjectSection from "../ProjectSection";
import ProjectBodyText from "../ProjectBodyText";
import ProjectTakeaway from "../ProjectTakeaway";
import ProjectClosing from "../ProjectClosing";
import Image from "next/image";

const ACCENT = "lime";

export default function AliceAdminCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="02 / PROFESSIONAL PROJECT"
            title="AR Navigation Admin."
            subtitle="Making complex data manageable."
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
            width={1672}
            height={941}
            className="mb-16 md:mb-20"
          />

          <ProjectSection
            eyebrow="The Challenge"
            heading="A better way to navigate."
          >
            <ProjectBodyText lead="공간에 대한 정보를 숫자와 텍스트만으로 관리할 수 있을까?">
              기존 Java 기반의 AR 네비게이션 어드민은 복잡한 코드베이스로 인해
              기능 수정과 확장에 어려움이 있었습니다. 또한 지도상의 위치와
              경로를 다루는 서비스임에도 텍스트와 테이블 중심의 인터페이스로
              구성되어 있어 공간 정보를 직관적으로 파악하기 어려웠습니다. 기존
              기능을 새로운 기술로 옮기는 것에 그치지 않고, 개발자가
              유지보수하기 쉬우면서도 운영자가 보다 편리하게 사용할 수 있는 관리
              환경을 만드는 것을 목표로 삼았습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/ae8bb8a2-1033-4570-ae99-642b764d3f40"
              unoptimized
              alt="기존 Java 기반의 AR 네비게이션 어드민은 복잡한 코드베이스로 인해 기능 수정과 확장에 어려움이 있었고, 지도상의 위치와 경로를 다루는 서비스임에도 텍스트와 테이블 중심의 인터페이스로 구성되어 있어 공간 정보를 직관적으로 파악하기 어려웠던 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Rebuild"
            heading="A fresh start, a stronger foundation."
          >
            <ProjectBodyText lead="기존 시스템을 이해하는 것부터 새로운 구조를 설계하는 것까지.">
              어드민 페이지의 전면 리뉴얼을 단독으로 담당했습니다. 기존 서비스의
              기능과 데이터 흐름을 파악하고, React 기반의 프론트엔드 구조를
              처음부터 다시 설계했습니다. Recoil을 활용해 페이지와 컴포넌트 간
              상태를 관리하고, 복잡한 관리 기능을 역할에 따라 분리했습니다. 기존
              서비스의 기능을 유지하면서도 이후의 수정과 확장에 대응하기 쉬운
              개발 구조를 구축하는 데 집중했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/a9f4968c-ae07-43b0-bef7-23b7018b91dc"
              unoptimized
              alt="기존 서비스의 기능과 데이터 흐름을 파악하고, React 기반의 프론트엔드 구조를 처음부터 다시 설계하여 Recoil을 활용해 페이지와 컴포넌트 간 상태를 관리하고, 복잡한 관리 기능을 역할에 따라 분리한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Visualization"
            heading="Connecting the dots."
          >
            <ProjectBodyText lead="텍스트 속에 있던 공간 정보를 지도 위로 옮겼습니다.">
              AR 네비게이션의 핵심 데이터인 POI(Point of Interest)와 경로는
              위치와 공간적 관계를 함께 이해해야 하는 정보입니다. 기존의
              텍스트·테이블 중심 인터페이스에서는 이러한 관계를 한눈에 파악하기
              어려웠습니다. Canvas API를 활용해 지도 위에 AR 경로와 POI를
              시각화하고, 데이터와 화면의 상태를 연결하는 인터랙션을
              구현했습니다. 개별 데이터뿐 아니라 위치와 경로 사이의 관계까지
              직관적으로 확인할 수 있는 관리 환경으로 전환했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/98487fbd-c3ad-44fb-af3a-34c528ece2d4"
              unoptimized
              alt="AR 네비게이션의 핵심 데이터인 POI와 경로를 지도 위에 시각화하고, 데이터와 화면의 상태를 연결하는 인터랙션을 구현한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Workflow"
            heading="Less friction, more clarity."
          >
            <ProjectBodyText lead="복잡한 데이터를 다루는 일이 복잡한 경험이 되지 않도록.">
              운영자가 AR POI, 경로, 사용자 정보를 효율적으로 관리할 수 있도록
              각 기능의 인터페이스와 상태 기반 인터랙션을 설계했습니다. 데이터의
              양이 많아져도 필요한 정보를 빠르게 찾을 수 있도록 필터, 정렬, 검색
              기능을 구현했습니다. 단순히 데이터를 화면에 표시하는 것을 넘어,
              운영자가 원하는 정보를 탐색하고 관리하는 전체 흐름을 고려했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/bda27f03-4180-405f-abf0-9c8fa0ceb94d"
              unoptimized
              alt="운영자가 AR POI, 경로, 사용자 정보를 효율적으로 관리할 수 있도록 각 기능의 인터페이스와 상태 기반 인터랙션을 설계하고, 데이터의 양이 많아져도 필요한 정보를 빠르게 찾을 수 있도록 필터, 정렬, 검색 기능을 구현한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Refinement"
            heading="Consistency in every corner."
          >
            <ProjectBodyText lead="작은 일관성이 쌓여 더 나은 관리 환경을 만듭니다.">
              여러 관리 페이지에서 반복되는 UI 요소를 공통 컴포넌트로 설계해
              페이지 간 시각적·기능적 일관성을 확보했습니다. 중복 구현을 줄이고,
              공통 요소의 변경을 보다 효율적으로 관리할 수 있는 구조를
              구축했습니다. 반응형 레이아웃과 크로스 브라우징 대응, 렌더링
              최적화를 통해 다양한 환경에서 안정적으로 동작하는 관리
              인터페이스를 구현했습니다. 새로운 기능을 만드는 것뿐 아니라
              지속적으로 관리하고 발전시킬 수 있는 서비스의 품질을 고려했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/cd916b9b-5489-44d5-9e88-53b913dc24ad"
              unoptimized
              alt="여러 관리 페이지에서 반복되는 UI 요소를 공통 컴포넌트로 설계해 페이지 간 시각적·기능적 일관성을 확보하고, 중복 구현을 줄이고, 공통 요소의 변경을 보다 효율적으로 관리할 수 있는 구조를 구축하며, 반응형 레이아웃과 크로스 브라우징 대응, 렌더링 최적화를 통해 다양한 환경에서 안정적으로 동작하는 관리 인터페이스를 구현한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            기존 시스템을 새롭게 만드는 일은 단순히 오래된 기술을 새로운 기술로
            교체하는 것이 아니었습니다. 이미 존재하는 기능과 요구사항을
            이해하고, 무엇을 유지해야 하며 무엇을 개선해야 하는지 판단하는
            과정이었습니다.
            <br />
            <br />
            특히 공간 정보를 다루는 인터페이스를 구현하면서, 같은 데이터라도
            어떻게 표현하느냐에 따라 사용자가 정보를 이해하고 활용하는 방식이
            달라질 수 있다는 것을 배웠습니다.
            <br />
            <br />
            개발자에게 편리한 구조와 사용자에게 편리한 화면. 두 가지를 함께
            고민하며 기술적 개선이 실제 사용 경험의 개선으로 이어지는 개발을
            지향하게 되었습니다.
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
