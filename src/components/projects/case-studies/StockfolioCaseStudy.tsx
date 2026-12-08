import { Project } from "@/types/project";
import ProjectBackLink from "../ProjectBackLink";
import ProjectHeader from "../ProjectHeader";
import ProjectMetadata from "../ProjectMetadata";
import ProjectFigure from "../ProjectFigure";
import ProjectSection from "../ProjectSection";
import ProjectDiagram from "../ProjectDiagram";
import ProjectTakeaway from "../ProjectTakeaway";
import ProjectNavigation from "../ProjectNavigation";
import ProjectClosing from "../ProjectClosing";

const ACCENT = "peach";

/** Matches docs/references/projects/03-recruitment.png. */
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

          <ProjectSection eyebrow="The UX Decision" heading="One step at a time.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              MobX로 상태를 관리하며 채용 지원 과정을 여러 단계로 나눈 폼으로 구성해, 한 번에 모든 정보를
              요구하지 않도록 했습니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["Step 1", "Step 2", "Step 3"]} />
          </ProjectSection>

          <ProjectSection eyebrow="Other Contributions" heading="Other contributions.">
            <ul className="space-y-3">
              <li className="flex gap-3 text-ink leading-relaxed">
                <span className="text-muted-foreground shrink-0">—</span>
                <span>로그인 로직 개선 및 FormData 기반 파일 업로드 기능으로 입력 과정 안정화</span>
              </li>
              <li className="flex gap-3 text-ink leading-relaxed">
                <span className="text-muted-foreground shrink-0">—</span>
                <span>캐러셀·모달 등 인터랙티브 UI 구현 및 공통 컴포넌트 설계로 코드 구조 일관성 확보</span>
              </li>
            </ul>
          </ProjectSection>

          <ProjectTakeaway eyebrow="A Little Takeaway" statement="Small details matter." accent={ACCENT} />
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectNavigation nextLabel="REGROOVE." nextHref="/projects/regroove" />
        <ProjectClosing />
      </div>
    </main>
  );
}
