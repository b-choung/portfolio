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

const ACCENT = "butter";

/** A wecode bootcamp team project — the earliest project in this collection. */
export default function MangoPeaceCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="10 / THE LITTLE LAB"
            title="Mango Peace."
            subtitle="What to eat, mapped out."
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
            eyebrow="The Everyday Question"
            heading="What's for lunch?"
          >
            <ProjectBodyText lead="매일 마주하는 작은 고민에, 조금 더 쉬운 답을.">
              오늘은 무엇을 먹을지, 어디로 갈지. 누구나 일상에서 마주하는 익숙한
              질문입니다. 부트캠프 팀 프로젝트로 참여한 망고피스는 위치 데이터를
              활용해 주변 맛집을 탐색하고 추천받을 수 있는 서비스입니다.
              사용자가 새로운 장소를 발견하는 순간부터 마음에 드는 장소를
              선택하기까지, 일상의 작은 고민을 덜어주는 인터페이스를 구현하고자
              했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Map"
            heading="Good things are closer than you think."
          >
            <ProjectBodyText lead="주소를 읽는 대신, 위치를 발견할 수 있도록.">
              KakaoMap API를 활용해 매장의 위치 데이터를 지도 위에
              시각화했습니다. 텍스트로 나열된 주소만으로는 파악하기 어려운
              공간적 정보를 지도 위에 표현해, 사용자가 주변 매장의 위치와 관계를
              직관적으로 확인할 수 있도록 구성했습니다. 위치라는 데이터를 단순히
              전달하는 것이 아니라, 사용자의 선택에 도움이 되는 정보로 표현하는
              데 집중했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/e06cd8f6-d575-4ece-a322-41899f0a2813"
              unoptimized
              alt="KakaoMap API를 활용해 매장의 위치 데이터를 지도 위에 시각화한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Details"
            heading="A closer look before a bite."
          >
            <ProjectBodyText lead="좋은 선택에는 충분한 정보가 필요하니까.">
              사용자가 관심 있는 매장을 저장하고 의견을 남길 수 있도록 REST
              API를 연동해 위시리스트와 댓글 기능을 구현했습니다. 매장 상세
              페이지에서는 리뷰 필터링과 이미지 캐러셀을 개발해 사용자가 원하는
              정보를 탐색하고 매장의 특징을 확인할 수 있도록 구성했습니다.
              장소를 발견하는 것에서 끝나지 않고, 자신에게 맞는 장소인지
              판단하는 과정까지 고려했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Search"
            heading="Less noise, better results."
          >
            <ProjectBodyText lead="모든 입력에 즉시 반응하는 것이 항상 좋은 것은 아니니까.">
              검색어를 입력할 때마다 API 요청이 발생하는 대신, 디바운싱을 적용해
              일정 시간 동안 추가 입력이 없을 때 검색 요청을 실행하도록
              구현했습니다. 사용자의 자연스러운 입력 흐름을 유지하면서 불필요한
              네트워크 요청을 줄이는 방식을 선택했습니다. 화면에서 직접 드러나지
              않는 작은 기술적 결정 역시 서비스의 사용 경험과 효율성에 영향을 줄
              수 있다는 점을 고려했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/800f173b-1574-4c1f-9cdb-155d22ff9657"
              unoptimized
              alt="검색어를 입력할 때마다 API 요청이 발생하는 대신, 디바운싱을 적용해 일정 시간 동안 추가 입력이 없을 때 검색 요청을 실행하도록 구현한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="Under the Hood"
            heading="From local to live."
          >
            <ProjectBodyText lead="개별적인 기능들을 하나의 서비스로 연결했습니다.">
              React Router를 활용해 매장 탐색과 상세 정보 확인 등 각 페이지를
              구성하고, 페이지 간 이동이 자연스럽게 이어지도록 구현했습니다. AWS
              S3를 활용한 배포를 통해 로컬 개발 환경에서 구현한 결과물을 실제로
              접근할 수 있는 웹 서비스로 연결했습니다. 기능 구현부터 서비스
              배포까지 웹 애플리케이션 개발의 전체적인 흐름을 경험했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            사용자에게 필요한 것은 언제나 더 많은 정보나 더 많은 기능은 아니라는
            것을 생각하게 된 프로젝트입니다.
            <br />
            <br />
            같은 정보라도 어떻게 보여주는지, 어떤 순서로 탐색할 수 있는지,
            사용자의 행동에 어떻게 반응하는지에 따라 서비스의 경험은 달라질 수
            있습니다.
            <br />
            <br />
            지도 위의 작은 마커부터 검색 요청을 처리하는 로직까지, 각각의 기술적
            결정이 하나의 사용자 경험으로 연결되는 과정을 경험했습니다.
            <br />
            <br />
            일상의 익숙한 문제를 기술로 조금 더 편리하게 만드는 것. 지금도 제가
            무언가를 만드는 이유 중 하나입니다.
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
