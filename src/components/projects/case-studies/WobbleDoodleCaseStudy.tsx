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

const ACCENT = "peach";

export default function WobbleDoodleCaseStudy({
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
            eyebrow="07 / THE LITTLE LAB"
            title="Wobble Doodle."
            subtitle="A place for curiosity to land."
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
            eyebrow="The Little Habit"
            heading="Writing it down before it scatters."
          >
            <ProjectBodyText lead="배운 것과 만들어 본 것이 흩어지지 않도록.">
              개발과 AI를 탐구하는 과정에서 수많은 질문과 아이디어, 작은
              발견들을 마주했습니다. 그 생각들을 그냥 흘려보내기보다 저만의
              언어로 정리하고 기록할 수 있는 공간을 만들고 싶었습니다. 잘 정리된
              지식뿐 아니라 아직 답을 찾지 못한 질문, 직접 만들어 본 것, 그리고
              예상대로 되지 않았던 것까지. Wobble Doodle은 완성된 결론보다
              탐구하는 과정 자체를 담기 위해 시작한 기술 블로그입니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Identity"
            heading="A little wobble, a little doodle."
          >
            <ProjectBodyText lead="조금 흔들려도, 자유롭게 낙서해도 괜찮은 공간.">
              흔들리며 탐색한다는 의미의 Wobble과 자유로운 낙서와 실험을
              의미하는 Doodle을 조합해 브랜드 이름을 지었습니다. 기술 블로그라고
              해서 반드시 딱딱하고 정형화된 모습일 필요는 없다고 생각했습니다.
              기술적인 깊이와 장난기 있는 감성이 자연스럽게 공존하는 공간을
              만들고 싶었습니다. 브랜드의 방향성을 정의하고, 컬러와
              타이포그래피, UI 컴포넌트, 그래픽 요소까지 일관된 디자인
              시스템으로 구성했습니다. 글의 내용뿐 아니라 공간의 분위기에서도
              저만의 개발 가치관과 개성이 느껴지도록 설계했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Content"
            heading="Four ways to stay curious."
          >
            <ProjectBodyText lead="호기심을 탐구하고, 배우고, 만들고, 돌아보는 네 가지 방법">
              단순히 기술 스택이나 주제에 따라 글을 분류하는 대신, 개발자로서
              생각하고 성장하는 과정을 네 가지 콘텐츠 카테고리로 표현했습니다.
              <br />
              <br />
              <span className="font-semibold">Wobble Lab — Explore</span>
              <br />
              호기심에서 시작된 기술 탐구와 실험.
              <br />
              <br />
              <span className="font-semibold">Doodle Notes — Learn</span>
              <br />
              새롭게 배운 지식과 생각을 정리하는 기록.
              <br />
              <br />
              <span className="font-semibold">Playground — Build</span>
              <br />
              작은 아이디어를 실제로 만들어 보는 놀이터.
              <br />
              <br />
              <span className="font-semibold">Oops! — Reflect</span>
              <br />
              실패와 예상 밖의 결과에서 발견한 배움.
              <br />
              <br />
              카테고리와 태그, 검색 기능을 통해 콘텐츠가 늘어나더라도 독자가
              관심 있는 글을 쉽게 발견하고 탐색할 수 있도록 구성했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Foundation"
            heading="A space built to grow."
          >
            <ProjectBodyText lead="글을 쓰는 공간도 결국 하나의 프로덕트니까.">
              Next.js 15의 App Router와 React 19를 기반으로 블로그를 구축하고,
              Tailwind CSS 4와 shadcn/ui를 활용해 브랜드의 시각적 방향성을
              일관된 인터페이스로 구현했습니다. 게시글은 Markdown 파일로
              관리하고, Frontmatter를 활용해 제목, 작성일, 카테고리, 태그 등의
              메타데이터를 구조화했습니다. 콘텐츠와 화면의 표현 방식을 분리해
              새로운 글을 추가할 때마다 별도의 UI를 구현할 필요가 없도록
              구성했습니다. 코드 블록과 문법 하이라이팅, 반응형 레이아웃을
              적용해 기술적인 내용을 다양한 환경에서 편안하게 읽을 수 있도록
              했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Workflow"
            heading="From a little note to the web."
          >
            <ProjectBodyText lead="기록하고 싶을 때, 기록하는 일에만 집중할 수 있도록.">
              블로그를 지속적으로 운영하기 위해 콘텐츠 작성부터 배포까지의
              과정도 간결하게 구성했습니다. Markdown 파일에 글을 작성하고
              GitHub에 변경 사항을 반영하면, Vercel과 연동된 자동 배포 환경을
              통해 새로운 콘텐츠가 웹에 게시됩니다. 글을 발행할 때마다 반복적인
              배포 작업을 수행할 필요 없이, 콘텐츠 작성과 관리에 집중할 수 있는
              환경을 구축했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/59cff6a7-6510-4c78-92ec-6c0c13ceb205"
              unoptimized
              alt="블로그에 글을 작성하고 GitHub에 변경 사항을 반영하면, Vercel과 연동된 자동 배포 환경을 통해 새로운 콘텐츠가 웹에 게시되는 워크플로우를 보여주는 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Discoverability"
            heading="Good stories deserve to be found."
          >
            <ProjectBodyText lead="기록하는 것만큼, 그 기록이 발견될 수 있도록.">
              블로그에 작성한 콘텐츠가 검색 엔진에서도 적절하게 이해될 수 있도록
              기술적인 기반을 마련했습니다. 게시글별 동적 메타데이터를 구성하고,
              Sitemap과 robots.txt를 통해 검색 엔진이 콘텐츠를 탐색할 수 있는
              환경을 구축했습니다. RSS 피드도 제공해 독자가 새로운 글을
              지속적으로 구독할 수 있도록 했습니다. 좋은 콘텐츠를 작성하는
              것에서 한 걸음 더 나아가, 그 콘텐츠가 필요한 사람에게 닿을 수 있는
              방법까지 고민했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Collaboration"
            heading="From intention to implementation."
          >
            <ProjectBodyText lead="코드를 요청하기 전에, 만들고 싶은 것을 먼저 정의했습니다.">
              AI에게 곧바로 구현을 요청하기보다, 제가 원하는 결과물이 무엇인지
              AI와 함께 구체화하는 과정부터 시작했습니다. 브랜드의 방향성,
              디자인 시스템, 콘텐츠 구조, 화면 구성 등 막연한 아이디어를
              구체적인 요구사항으로 발전시키고, 이를 실제 개발에 활용할 수 있는
              구현 프롬프트로 정리했습니다. 구현 과정에서는 결과물이 처음 의도한
              방향과 일치하는지 검토하고, 필요한 부분을 다시 구체화하며 완성도를
              높였습니다. 콘텐츠 작성과 코드 리뷰에도 Claude AI를 활용했습니다.
              AI에게 단순히 작업을 위임하는 것이 아니라, 명확한 방향과 판단
              기준을 바탕으로 함께 결과물을 만들어 가는 방식을 탐색했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/b6b5f9d5-f2fa-4750-ae1c-a03f1b9af198"
              unoptimized
              alt="AI에게 곧바로 구현을 요청하기보다, 제가 원하는 결과물이 무엇인지 AI와 함께 구체화하는 과정부터 시작하고, 이를 실제 개발에 활용할 수 있는 구현 프롬프트로 정리하며, 구현 과정에서는 결과물이 처음 의도한 방향과 일치하는지 검토하고, 필요한 부분을 다시 구체화하며 완성도를 높이는 과정을 보여주는 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            블로그를 만드는 과정은 제가 어떤 개발자인지, 무엇에 관심을 갖고
            있으며, 어떤 방식으로 성장하고 싶은지를 돌아보는 과정이기도
            했습니다. <br />
            <br />
            브랜드를 정의하고, 콘텐츠의 방향을 고민하고, 그것을 실제 웹 서비스로
            구현하면서 기술과 디자인, 글쓰기를 하나의 경험으로 연결할 수
            있었습니다. <br />
            <br />
            AI와 함께 개발하는 과정에서는 원하는 결과를 얻기 위해 무엇을 만들
            것인지뿐 아니라 왜 그렇게 만들고 싶은지를 명확하게 정의하는 일이
            중요하다는 것을 느꼈습니다. <br />
            <br />
            Wobble Doodle은 완성된 지식을 전시하는 공간이 아닙니다. 새로운
            질문을 던지고, 작은 실험을 시도하고, 때로는 실패하면서 조금씩 성장해
            나가는 과정을 담는 공간입니다. <br />
            <br />
            아직 궁금한 것이 많고, 앞으로 만들어 보고 싶은 것도 많습니다. <br />
            <br />
            그래서 이 블로그 역시 저처럼 계속해서 만들어지는 중입니다.
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
