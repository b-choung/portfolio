import { Project } from "@/types/project";
import ProjectBackLink from "../ProjectBackLink";
import ProjectHeader from "../ProjectHeader";
import ProjectMetadata from "../ProjectMetadata";
import ProjectLinks from "../ProjectLinks";
import ProjectFigure from "../ProjectFigure";
import ProjectSection from "../ProjectSection";
import ProjectBodyText from "../ProjectBodyText";
import ProjectTakeaway from "../ProjectTakeaway";
import ProjectClosing from "../ProjectClosing";
import Image from "next/image";

const ACCENT = "lime";

/** A wecode bootcamp team project — framed as participation, not a solo lead. */
export default function TwentyTwoPercentCaseStudy({
  project,
}: {
  project: Project;
}) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="09 / THE LITTLE LAB"
            title="22Percent."
            subtitle="Making numbers feel less like numbers."
            intro={project.longDescription ?? project.description}
          />

          <ProjectMetadata
            items={[
              { label: "Role / Type", value: "Frontend / Personal" },
              { label: "Period", value: project.period },
              { label: "Stack", value: project.techStack.join(" · ") },
            ]}
          />

          <ProjectLinks
            deployUrl={project.deployUrl}
            githubUrl={project.githubUrl}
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
            heading="Finance, without the intimidation."
          >
            <ProjectBodyText lead="숫자가 복잡할수록, 그것을 이해하는 경험은 단순해야 하니까.">
              부트캠프 팀 프로젝트로 참여한 P2P 대출 서비스입니다. 투자 현황부터
              금융 상품 정보까지, 다양한 숫자와 데이터를 다루는 서비스의
              프론트엔드를 개발했습니다. 금융 정보를 정확하게 전달하는
              것만큼이나 사용자가 그 정보를 쉽게 이해하고 탐색할 수 있도록
              만드는 데 관심을 가졌습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Visualization"
            heading="Making numbers make sense."
          >
            <ProjectBodyText lead="숫자를 읽는 것에서, 숫자의 의미를 이해하는 것으로.">
              로그인한 사용자별 투자 현황을 원형 차트와 레이블을 활용해
              시각화했습니다. 텍스트와 숫자만으로 전달되는 정보에 시각적인
              맥락을 더해, 사용자가 자신의 투자 현황을 한눈에 파악할 수 있도록
              구성했습니다. 같은 데이터라도 표현하는 방식에 따라 정보를 이해하는
              경험이 달라질 수 있다는 점에 주목했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/48299bea-d05a-4307-ad45-2d4aa3567b7d"
              unoptimized
              alt="로그인한 사용자별 투자 현황을 원형 차트와 레이블을 활용해 시각화한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Components"
            heading="Small pieces, built to fit."
          >
            <ProjectBodyText lead="반복되는 화면에는 반복 가능한 구조를.">
              여러 금융 상품을 일관된 형태로 제공할 수 있도록 재사용 가능한 상품
              카드 컴포넌트를 설계했습니다. 상품별로 달라지는 데이터와 공통적인
              UI 구조를 분리해, 동일한 컴포넌트로 다양한 상품 정보를 표현할 수
              있도록 구성했습니다. 화면의 시각적 일관성을 유지하는 동시에
              반복적인 구현을 줄일 수 있는 구조를 고민했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/59a538c7-8d21-4b97-baa4-043b890e80e4"
              unoptimized
              alt="여러 금융 상품을 일관된 형태로 제공할 수 있도록 재사용 가능한 상품 카드 컴포넌트를 설계한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Interaction"
            heading="Making exploration feel natural."
          >
            <ProjectBodyText lead="원하는 정보를 찾는 과정도 서비스 경험의 일부입니다.">
              사용자가 자신의 기준에 맞는 금융 상품을 탐색할 수 있도록 필터와
              정렬 기능을 구현했습니다. 양방향 레인지 슬라이더를 통해 원하는
              범위를 직관적으로 설정할 수 있도록 하고, 이미지 캐러셀과 장바구니
              이동 등 상품 탐색 과정에 필요한 세부 인터랙션을 구현했습니다.
              정보를 보여주는 화면에서 한 걸음 더 나아가, 사용자가 정보를
              능동적으로 탐색하고 선택할 수 있는 인터페이스를 만들고자 했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Flow"
            heading="A little patience, made visible."
          >
            <ProjectBodyText lead="기다리는 순간에도 화면은 사용자와 소통해야 하니까.">
              페이지네이션을 적용해 데이터를 나누어 요청하고, 네트워크 요청이
              진행되는 동안에는 로딩 스피너를 통해 현재 상태를 전달하도록
              구현했습니다. 데이터가 화면에 표시되는 순간뿐 아니라, 그 데이터가
              도착하기까지의 과정도 사용자 경험의 일부라고 생각했습니다. 작은 UI
              요소를 통해 사용자가 서비스의 현재 상태를 이해할 수 있도록
              구성했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            프론트엔드 개발은 단순히 화면을 보기 좋게 만드는 일이 아니라,
            데이터와 사용자 사이의 경험을 설계하는 일이라는 것을 배운
            프로젝트입니다.
            <br />
            <br /> 복잡한 데이터를 시각화하고, 반복되는 화면을 컴포넌트로
            구성하고, 사용자의 행동과 시스템의 상태를 인터페이스에 반영하는
            과정에서 화면 뒤에 존재하는 다양한 고민을 경험했습니다.
            <br />
            <br />
            사용자에게는 직관적인 화면을, 개발자에게는 이해하고 재사용하기 쉬운
            구조를 제공하는 것.
            <br />
            <br />
            지금도 중요하게 생각하는 개발 방식의 기초를 다질 수 있었던
            경험입니다.
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
