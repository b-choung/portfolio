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

const ACCENT = "peach";

export default function StockfolioCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="03 / PROFESSIONAL PROJECT"
            title="Landing & Recruitment."
            subtitle="Making the first step easier."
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
            eyebrow="The Chalenge"
            heading="Through the applicant's eyes."
          >
            <ProjectBodyText lead="기업의 입장이 아닌, 지원자의 입장에서 화면을 바라봤습니다.">
              기업의 서비스와 가치를 전달하는 랜딩 페이지와 지원자에게 채용
              정보를 제공하는 채용 페이지 개발에 참여했습니다. 채용 지원 화면을
              개발하는 과정에서 지원자가 한 번에 많은 정보를 입력해야 한다는
              점에 주목했습니다. 지원서를 작성하는 과정 자체가 부담이 될 수
              있다고 생각했고, 입력 단계를 나누고 작성 중인 내용을 저장할 수
              있는 방식으로 개선할 것을 제안했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/5deb6180-8249-4b12-87e2-6eb735a5edc7"
              unoptimized
              alt="한 번에 많은 정보를 입력해야 하는 기존 방식과 단계별 입력 방식의 차이를 표현하는 Before & After 일러스트."
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The UX Decision"
            heading="One step at a time."
          >
            <ProjectBodyText lead="한 번에 모든 것을 요구하기보다, 한 걸음씩 나아갈 수 있도록.">
              지원자의 입력 부담을 줄이기 위해 제안한 단계별 지원 프로세스가
              실제 서비스에 반영되었습니다. MobX를 활용해 각 단계의 폼 데이터를
              관리하고, 여러 화면에 걸쳐 입력 과정이 자연스럽게 이어지도록
              구현했습니다. 작성 중인 내용을 중간에 저장할 수 있도록 구성해
              지원자가 자신의 상황과 속도에 맞춰 지원서를 작성할 수 있는 경험을
              만들었습니다. 기능을 구현하는 것에서 한 걸음 더 나아가, 사용자가
              그 기능을 이용하는 과정까지 고민한 경험이었습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/47493eef-96f6-41d9-816d-ea788eaa46bc"
              unoptimized
              alt="MobX를 활용해 각 단계의 폼 데이터를 관리하고, 여러 화면에 걸쳐 입력 과정이 자연스럽게 이어지도록 구현한 화면 다이어그램."
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Reliability"
            heading="Making every step count."
          >
            <ProjectBodyText lead="사용자가 입력한 정보가 안정적으로 전달될 수 있도록.">
              채용 지원 과정에서 필요한 로그인 UX를 개선하고, FormData를 활용한
              파일 업로드 기능을 구현했습니다. 텍스트 입력뿐 아니라 인증과 파일
              제출까지 이어지는 지원 과정이 원활하게 동작하도록 각 기능을
              연결했습니다. 사용자에게는 자연스러운 하나의 흐름으로 느껴질 수
              있도록 입력 과정의 안정성을 고려했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/75eb19f6-2359-447a-8f3d-9284c47033f7"
              unoptimized
              alt="채용 지원 과정에서 필요한 로그인 UX를 개선하고, FormData를 활용한 파일 업로드 기능을 구현하여 텍스트 입력뿐 아니라 인증과 파일 제출까지 이어지는 지원 과정이 원활하게 동작하도록 각 기능을 연결한 화면 다이어그램."
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Interface"
            heading="Small details, better experiences."
          >
            <ProjectBodyText lead="작은 인터랙션에도 사용자를 위한 이유가 있어야 하니까.">
              기업의 정보를 전달하는 랜딩 페이지와 채용 페이지에 캐러셀, 모달 등
              다양한 인터랙티브 UI를 구현했습니다. 콘텐츠의 특성과 사용자의 탐색
              흐름을 고려해 정보를 효과적으로 전달하는 화면을 구성했습니다. 여러
              화면에서 반복되는 UI 요소는 공통 컴포넌트로 설계해 코드의 중복을
              줄이고, 페이지 간 시각적·기능적 일관성을 확보했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/b5fb3946-f514-41da-bf9c-631e9a6c8b24"
              unoptimized
              alt="기업의 정보를 전달하는 랜딩 페이지와 채용 페이지에 캐러셀, 모달 등 다양한 인터랙티브 UI를 구현하고, 여러 화면에서 반복되는 UI 요소는 공통 컴포넌트로 설계해 코드의 중복을 줄이고, 페이지 간 시각적·기능적 일관성을 확보한 화면 다이어그램."
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            개발자의 역할은 주어진 요구사항을 정확하게 구현하는 것에서
            시작하지만, 반드시 거기에서 끝날 필요는 없다고 생각합니다.
            <br />
            <br />
            지원자의 입장에서 화면을 바라보고, 작은 불편함을 발견해 개선 방향을
            제안했습니다. 그리고 그 제안이 실제 서비스에 반영되는 과정을
            경험하며 개발자 역시 제품의 방향과 사용자 경험에 기여할 수 있다는
            것을 배웠습니다.
            <br />
            <br />
            무엇을 만들 것인지뿐 아니라 왜 만들어야 하는지, 그리고 사용하는
            사람에게 어떤 경험을 제공할 것인지.
            <br />
            <br />이 프로젝트는 기능 너머의 문제를 바라보는 개발자로 성장하는
            첫걸음이 되었습니다.
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
