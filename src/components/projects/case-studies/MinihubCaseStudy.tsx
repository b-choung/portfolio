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

export default function MinihubCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="05 / THE LITTLE LAB"
            title="MiniHub."
            subtitle="Small ideas. Big curiosity."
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
            eyebrow="The Little Idea"
            heading="An idea is worth making."
          >
            <ProjectBodyText lead="모든 아이디어가 거창할 필요는 없으니까.">
              AI-assisted Development이라는 새로운 개발 방식을 직접 경험해 보고
              싶었습니다. 무엇을 만들지 고민하다가, 하나의 완성된 서비스를
              만드는 대신 일상에서 떠오르는 작은 아이디어들을 하나씩 구현해
              보기로 했습니다. 필요해서 만들어 본 것, 재미있을 것 같아서 만들어
              본 것, 그저 가능성이 궁금해서 만들어 본 것까지. MiniHub는 그렇게
              작은 호기심들을 모아 놓은 저만의 실험 공간입니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Collection"
            heading="A bunch of little things."
          >
            <Image
              src="https://github.com/user-attachments/assets/2a0adc69-7750-42ab-a549-6250f323a360"
              unoptimized
              alt="MiniHub에 등록된 미니앱들의 목록과 각 앱의 설명을 보여주는 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Collaboration"
            heading="Two minds, many ideas"
          >
            <ProjectBodyText lead="혼자 만드는 프로젝트, 혼자만의 생각으로 만들지는 않았습니다.">
              Claude AI를 단순한 코드 생성 도구가 아닌 아이디어를 함께
              구체화하는 협업 도구로 활용했습니다. 프로젝트 기획부터 기능 정의,
              콘텐츠 작성, 구현 및 코드 리뷰까지 개발 과정 전반에서 AI와 의견을
              주고받았습니다. 아이디어를 빠르게 구현하는 것뿐 아니라 생성된
              코드와 제안된 방향을 검토하며, AI와 함께 개발하는 과정에서
              개발자가 어떤 판단과 역할을 맡아야 하는지도 탐색했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection eyebrow="Under the Hood" heading="Room for one more.">
            <ProjectBodyText lead="다음 아이디어가 들어올 자리를 남겨 두었습니다.">
              MiniHub는 완성된 하나의 서비스보다 계속해서 새로운 아이디어를 담을
              수 있는 공간에 가깝습니다. Next.js를 기반으로 각 미니앱을
              독립적으로 구성하고, App Registry를 통해 등록된 앱들이 공통
              레이아웃을 공유하도록 설계했습니다. 새로운 아이디어가 떠오르면
              기존 구조를 크게 변경하지 않고 미니앱을 추가할 수 있도록
              구성했습니다. 무엇을 더 만들게 될지 모르기 때문에, 그 가능성을
              열어 두고 싶었습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            모든 프로젝트에 거창한 목표나 명확한 성공 기준이 필요한 것은
            아니라고 생각합니다.
            <br />
            <br />
            MiniHub에서는 아이디어를 떠올리고, 직접 만들어 보고, 그 과정에서
            새로운 것을 발견하는 즐거움에 집중했습니다.
            <br />
            <br />
            AI와 함께 개발하면서 아이디어를 구현하기까지의 진입 장벽은
            낮아졌지만, 무엇을 만들고 어떤 경험을 제공할 것인지에 대한 고민은
            여전히 개발자의 몫이라는 것을 느꼈습니다.
            <br />
            <br />
            작은 아이디어를 실제로 만들어 보는 일은 또 다른 질문과 호기심으로
            이어졌습니다.
            <br />
            <br />
            MiniHub는 완성된 결과물이라기보다 앞으로도 계속 채워 나갈 수 있는
            저만의 놀이터입니다.
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
