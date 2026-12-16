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

const ACCENT = "lavender";

/** Self-referential by nature — the page the visitor is reading this on IS the project. */
export default function PortfolioCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="08 / THE LITTLE LAB"
            title="Portfolio."
            subtitle="What you're reading right now."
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
            eyebrow="The Question"
            heading="What if a résumé could feel like a person?"
          >
            <ProjectBodyText lead="경력과 기술을 나열하는 것만으로는 저를 충분히 설명할 수 없었습니다.">
              어떤 기술을 사용해 왔는지, 어떤 프로젝트를 경험했는지는 이력서에
              담을 수 있습니다. 하지만 무엇에 호기심을 느끼고, 어떤 방식으로
              문제를 해결하며, 무언가를 만드는 과정에서 어떤 즐거움을 느끼는지는
              쉽게 드러나지 않습니다. 그래서 개발자로서의 경험뿐 아니라 만드는
              사람으로서의 개성과 생각을 함께 담을 수 있는 공간을 만들고
              싶었습니다. 지금 보고 계신 이 웹사이트가 바로 그 결과물입니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Identity"
            heading="A little code, a little character."
          >
            <ProjectBodyText lead="코드는 견고하게, 표현은 조금 자유롭게.">
              전문성과 장난기가 자연스럽게 공존하는 포트폴리오를 만들고
              싶었습니다. 개발자로서의 경험을 진지하게 전달하면서도, 그 과정에서
              저만의 개성과 호기심이 느껴지기를 바랐습니다. 따뜻한 종이 질감의
              컬러, 부드러운 파스텔 포인트, 손으로 그린 듯한 일러스트와
              타이포그래피를 활용해 Playful Editorial이라는 시각적 방향성을
              구체화했습니다. 작은 그래픽 요소부터 페이지 전체의 레이아웃까지,
              서로 다른 요소들이 하나의 브랜드처럼 느껴지도록 구성했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/21c6405b-284b-4d06-8eb8-3e8567980185"
              unoptimized
              alt="포트폴리오 웹사이트의 시각적 방향성을 보여주는 화면 다이어그램. 따뜻한 종이 질감의 컬러, 부드러운 파스텔 포인트, 손으로 그린 듯한 일러스트와 타이포그래피를 활용해 Playful Editorial이라는 시각적 방향성을 구체화함."
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Story"
            heading="More than a list of things I've done."
          >
            <ProjectBodyText lead="무엇을 만들었는지만큼, 왜 그렇게 만들었는지도 중요하니까.">
              프로젝트를 단순히 기술 스택과 구현 기능의 목록으로 소개하는 대신,
              각각의 프로젝트가 시작된 이유와 해결하고자 했던 문제, 그 과정에서
              내린 결정들을 이야기로 풀어냈습니다. 회사에서 진행한 프로젝트에는
              기술적 고민과 문제 해결 과정을, 개인 프로젝트에는 작은 호기심과
              실험의 즐거움을 담았습니다. 각 프로젝트가 서로 다른 경험과 역량을
              보여주면서도, 하나의 개발자 이야기로 연결될 수 있도록 콘텐츠의
              구조와 표현 방식을 설계했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Build"
            heading="One brand, from design to code."
          >
            <ProjectBodyText lead="디자인과 개발 사이에 선을 긋지 않았습니다.">
              Next.js 15의 App Router와 React 19를 기반으로 웹사이트의 구조를
              설계했습니다. Tailwind CSS 4와 shadcn/ui를 활용해 컬러,
              타이포그래피, 레이아웃, 공통 UI 컴포넌트에 일관된 디자인 규칙을
              적용했습니다. 브랜드 가이드와 디자인 시스템, 페이지별 구성 원칙을
              문서로 정리하며 디자인 의도가 실제 구현 과정에서도 유지될 수
              있도록 구성했습니다. 지금 이 문단을 감싸고 있는 레이아웃과 색,
              타이포그래피, 작은 일러스트까지 모두 그 과정에서 만들어진
              결과물입니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Collaboration"
            heading="AI-assisted, human-directed."
          >
            <ProjectBodyText lead="혼자 결정하지 않았지만, 결정은 결국 제가 했습니다.">
              AI를 활용해 브랜드 콘셉트와 디자인 방향을 탐색하고, 화면 구성과
              콘텐츠를 구체화했습니다. 원하는 디자인을 시각적인 레퍼런스로
              발전시키고, 이를 구현 프롬프트와 개발 지침으로 정리해 Claude
              Code를 활용한 개발 과정으로 연결했습니다. 구현된 화면이 처음
              의도한 디자인과 일치하는지 비교하고, 레이아웃과 타이포그래피,
              그래픽 요소의 차이를 하나씩 검토하며 결과물을 다듬었습니다. AI는
              다양한 가능성을 제안하고 구현을 도왔지만, 어떤 표현이 저답고 어떤
              방향이 적절한지를 판단하는 일은 여전히 제 몫이었습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/37fbf3c7-fdc5-46ae-8045-be0aac3e997e"
              unoptimized
              alt="AI를 활용해 브랜드 콘셉트와 디자인 방향을 탐색하고, 화면 구성과 콘텐츠를 구체화하며, 원하는 디자인을 시각적인 레퍼런스로 발전시키고, 이를 구현 프롬프트와 개발 지침으로 정리해 Claude Code를 활용한 개발 과정으로 연결하고, 구현된 화면이 처음 의도한 디자인과 일치하는지 비교하고, 레이아웃과 타이포그래피, 그래픽 요소의 차이를 하나씩 검토하며 결과물을 다듬는 과정을 보여주는 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            포트폴리오를 만드는 일은 단순히 지나온 경험을 정리하는 일이
            아니었습니다.
            <br />
            <br />
            어떤 문제를 해결할 때 즐거움을 느끼는지, 개발 과정에서 무엇을
            중요하게 생각하는지, 앞으로 어떤 개발자가 되고 싶은지를 다시
            질문하는 과정이었습니다.
            <br />
            <br />
            저를 소개하기 위해 시작한 프로젝트였지만, 만드는 과정에서 오히려 저
            자신을 조금 더 이해하게 되었습니다.
            <br />
            <br />
            앞으로 새로운 기술을 배우고, 새로운 문제를 만나고, 또 다른 무언가를
            만들게 되면 이 공간에도 새로운 이야기가 더해질 것입니다.
            <br />
            <br />
            저라는 개발자가 아직 완성되지 않았듯, 이 포트폴리오도 계속해서
            만들어지는 중입니다.
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
