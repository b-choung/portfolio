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

const ACCENT = "lime";

/** Last in the curated six, so "Up Next" points back to the full project list. */
export default function AutoFillCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="06 / THE LITTLE LAB"
            title="AUTO FILL."
            subtitle="Less repetition, more time."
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
            eyebrow="The Little Problem"
            heading="Why do the same thing twice?"
          >
            <ProjectBodyText lead="이미 입력한 데이터를 다시 입력해야 한다면?">
              매일 엑셀에 쌓인 100~200건의 데이터를 구글폼에 한 건씩 옮기느라,
              한 건에 1분 가까이, 하루 많게는 3시간 넘게 쓰고 있었습니다. 이미
              존재하는 정보를 반복해서 입력하는 과정이 꼭 필요한 일인지 의문이
              들었습니다. 조금의 코드로 누군가의 하루를 가볍게 만들 수 있지
              않을까 하는 생각에서 시작한 작은 자동화 프로젝트입니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection eyebrow="How It Works" heading="Three little steps.">
            <ProjectBodyText lead="복잡한 과정은 코드에, 간단한 조작은 사용자에게.">
              엑셀 파일을 업로드하면 데이터를 파싱하고, Google Form의 구조를
              분석해 각 입력 필드에 적합한 데이터를 매칭하도록 구현했습니다.
              매칭된 데이터를 기반으로 자동 입력을 생성해 반복적인 수작업을
              줄였습니다. 개발 지식이 없는 사용자도 쉽게 사용할 수 있도록 파일
              업로드부터 자동 입력까지의 과정을 간결한 인터페이스로
              구성했습니다.
            </ProjectBodyText>
            <Image
              src="https://github.com/user-attachments/assets/972e2188-6f3a-47b9-81d3-1c1f95b92ace"
              unoptimized
              alt="엑셀 파일을 업로드하면 데이터를 파싱하고, Google Form의 구조를 분석해 각 입력 필드에 적합한 데이터를 매칭하도록 구현한 화면 다이어그램"
              width={340}
              height={225}
              className="w-full max-w-100 h-auto"
            />
          </ProjectSection>

          <ProjectSection
            eyebrow="The Design Decision"
            heading="Just enough automation."
          >
            <ProjectBodyText lead="자동화할 수 있다고 해서 모든 것을 자동화해야 하는 것은 아니니까.">
              이 도구를 만드는 과정에서 얼마나 많은 기능을 자동화할 수
              있는지보다, 실제 사용자에게 어떤 자동화가 필요한지를 고민했습니다.
              반복적인 데이터 처리와 입력은 코드에 맡기되, 사용자가 작업의
              흐름을 이해하고 직접 제어할 수 있는 경험을 중요하게 생각했습니다.
              기술적으로 더 복잡한 도구를 만드는 것보다 사용자의 기존 업무
              방식에 자연스럽게 녹아드는 도구를 만드는 데 집중했습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectSection eyebrow="The Result" heading="Five seconds a row.">
            <ProjectBodyText lead="달라진 것은 과연 시간뿐일까?">
              건당 입력 시간이 약 1분에서 5초로 줄었고(약 92% 감소), 하루 많게는
              3시간 이상 걸리던 업무가 확인 과정을 포함해 1~2시간으로
              줄었습니다. 친구는 업무가 끝난 11월 말까지 약 4개월 동안 이 도구를
              썼고, 동료 3명에게 직접 사용법을 알려 주어 실사용자는 4명이
              되었습니다.
            </ProjectBodyText>
          </ProjectSection>

          <ProjectTakeaway accent={ACCENT}>
            거창한 아이디어나 새로운 기술이 없어도 의미 있는 무언가를 만들 수
            있다는 것을 발견한 프로젝트입니다.
            <br />
            <br />
            개발자에게는 비교적 간단한 코드가 다른 사람에게는 매일 반복하던
            번거로운 일을 덜어주는 도구가 될 수 있습니다.
            <br />
            기술의 가치는 얼마나 복잡한 것을 구현했는지가 아니라, 그것이
            누군가의 일상을 얼마나 나아지게 만드는지에 있을지도 모릅니다.
            <br />
            앞으로도 주변의 작은 불편함을 그냥 지나치지 않는 개발자이고
            싶습니다.
            <br />
            <br />
            <a
              href={`${personal.wobbleDoodleUrl}/blog/less-automation`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold hover:text-foreground transition-colors"
            >
              (POST) 자동화를 덜 했다: 비개발자 친구를 위한 구글폼 도구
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
