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
import { personal } from "@/data/personal";

const ACCENT = "lavender";

export default function RegrooveCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="04 / THE LITTLE LAB"
            title="REGROOVE."
            subtitle="Finding a rhythm in job hunting."
            intro={project.longDescription ?? project.description}
          />

          <ProjectMetadata
            items={[
              { label: "Role / Type", value: "Fullstack / Personal" },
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
            width={1536}
            height={1024}
            className="mb-16 md:mb-20"
          />

          <ProjectSection
            eyebrow="The Little Idea"
            heading="What if job hunting felt less chaotic?"
          >
            <ProjectBodyText lead="흩어진 채용 공고 사이에서 나만의 리듬을 찾기 위해.">
              여러 채용 플랫폼을 오가며 관심 있는 공고와 지원 현황을 관리하는
              일이 번거롭게 느껴졌습니다. 공고를 발견하는 것부터 지원 결과를
              확인하는 것까지, 하나의 공간에서 관리할 수 있다면 어떨까 하는
              질문에서 시작했습니다. 다시(Re) 리듬을 탄다(Groove)는 의미를 담아
              REGROOVE라는 이름을 붙였습니다. 구직 과정의 복잡함을 조금
              덜어내고, 자신만의 속도와 흐름을 찾을 수 있는 도구를 만들고
              싶었습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection
            eyebrow="The Parser"
            heading="One URL. A little magic."
          >
            <ProjectBodyText lead="공고를 정리하기 위해 또 다른 입력 작업을 해야 한다면?">
              사용자가 직접 공고 정보를 하나씩 입력해야 하는 번거로움을 줄이기
              위해, URL 하나만으로 채용 공고의 주요 정보를 추출하는 기능을
              구현했습니다. Cheerio를 활용해 페이지를 파싱하고, JSON-LD와 Open
              Graph 메타데이터에서 정보를 우선적으로 추출합니다. 부족한 정보는
              Claude API를 통해 보완하고, 자동 추출이 어려운 경우에는 수동으로
              입력할 수 있도록 폴백 구조를 설계했습니다.
              <br />
              <br />
              AI에 모든 처리를 맡기기보다, 기존의 구조화된 데이터를 최대한
              활용하고 필요한 부분에 AI를 사용하는 방식을 선택했습니다. 그 결과
              공고 1건 등록에 약 2분 걸리던 작업이 URL 입력 한 번으로 끝나,
              중앙값 2.8초(평균 3.1초)로 줄었습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/aa376f52-245b-4361-9b13-2fb3b2cd5a67"
              unoptimized
              alt="Cheerio를 활용해 페이지를 파싱하고, JSON-LD와 Open Graph 메타데이터에서 정보를 우선적으로 추출하고, 부족한 정보는 Claude API를 통해 보완하며, 자동 추출이 어려운 경우에는 수동으로 입력할 수 있도록 폴백 구조를 설계한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Experiment"
            heading="Is the AI actually helping?"
          >
            <ProjectBodyText lead="AI가 호출되었다는 것과 AI가 문제를 해결했다는 것은 다릅니다.">
              공고 파서의 동작을 측정하는 과정에서 모든 테스트 결과가 LLM 단계로
              기록되는 현상을 발견했습니다. 원인을 분석해 보니 메타데이터 추출
              로직의 한계와 실제 정보 보완 여부에 관계없이 LLM 사용으로 기록되는
              측정 방식에 문제가 있었습니다.
              <br />
              <br />
              측정 로직을 개선하고 원티드 채용 공고 20건을 대상으로 다시
              테스트했습니다. 제목과 회사명은 JSON-LD만으로 20건 모두 추출할 수
              있었습니다. LLM은 비어 있던 요구 기술을 20건 중 19건(95%)
              보완했지만, 비어 있던 마감일은 16건 중 하나도 채우지 못했습니다.
              이 파서에서 LLM의 실제 역할은 요구 기술 추출이었습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/fa02d0ff-ab6f-4c98-a1e3-5b062694be2f"
              unoptimized
              alt="원인을 분석해 보니 메타데이터 추출 로직의 한계와 실제 정보 보완 여부에 관계없이 LLM 사용으로 기록되는 측정 방식에 문제가 있었고, 측정 로직을 개선하고 원티드 채용 공고 20건을 대상으로 다시 테스트한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Experience"
            heading="Finding my own rhythm."
          >
            <ProjectBodyText lead="복잡한 구직 과정을 조금 더 가볍게.">
              관심 있는 공고와 지원 현황을 직관적으로 관리할 수 있도록 드래그 앤
              드롭 기반의 칸반 보드를 구현했습니다. 여러 플랫폼에 흩어진 공고를
              한곳에 모으고, 카드의 위치를 옮기는 간단한 조작으로 진행 상태를
              관리할 수 있도록 구성했습니다. Supabase를 활용해 데이터베이스와
              인증·권한 관리 구조를 구축하고, Tailwind CSS와 shadcn/ui를
              기반으로 일관된 인터페이스를 설계했습니다. 반복적으로 사용하는
              도구인 만큼 복잡한 기능을 늘리기보다 쉽고 가볍게 사용할 수 있는
              경험에 집중했습니다
            </ProjectBodyText>
          </ProjectSection>

          <ProjectTakeaway accent="butter">
            작은 불편함을 해결하기 위해 시작한 프로젝트는 어느새 AI의 역할과
            기술적 의사결정을 탐구하는 실험으로 이어졌습니다.
            <br />
            <br />
            처음에는 AI를 활용해 무엇을 자동화할 수 있을지에 관심이 있었다면,
            개발을 진행하면서 AI가 정말 필요한 부분은 어디인지, 그 기여도를
            어떻게 확인할 수 있는지에 더 관심을 갖게 되었습니다.
            <br />
            <br />
            AI를 사용한다는 사실 자체보다 중요한 것은 해결하려는 문제와 그에
            적합한 방법을 이해하는 것이라고 생각합니다.
            <br />
            <br />
            REGROOVE는 일상의 문제를 직접 해결하는 즐거움과, 당연하게 여겼던
            기술의 동작을 다시 질문해 보는 재미를 함께 발견한 프로젝트입니다.
            <br />
            <br />
            <a
              href={`${personal.wobbleDoodleUrl}/blog/measuring-llm-job-posting-parser`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold hover:text-foreground transition-colors"
            >
              (POST) LLM은 정말 일을 하고 있었을까: 채용 공고 파서를 측정해 본
              기록
            </a>
          </ProjectTakeaway>
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectClosing />
      </div>
    </main>
  );
}
