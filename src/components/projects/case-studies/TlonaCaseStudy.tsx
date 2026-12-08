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

const ACCENT = "lavender";

/** The flagship case study — deepest of the six, matching
 * docs/references/projects/01-metaverse.png. */
export default function TlonaCaseStudy({ project }: { project: Project }) {
  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 pt-12 pb-24 max-w-300 mx-auto w-full">
      <div className="max-w-200 mx-auto">
        <ProjectBackLink />

        <div className="mt-8">
          <ProjectHeader
            id={project.id}
            eyebrow="01 / PROFESSIONAL PROJECT"
            title="Metaverse Platform"
            subtitle="Building a world beyond the screen."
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
            width={1536}
            height={1024}
            className="mb-16 md:mb-20"
          />

          <ProjectSection eyebrow="The Foundation" heading="From zero to launch.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              서비스 페이지 프론트엔드를 처음부터 혼자 구축했습니다. Next.js 기반으로 라우팅과 공통 UI
              구조를 잡고, Recoil과 SWR로 전역 상태와 서버 데이터를 나누어 관리하는 구조를 설계했습니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["Application", "Routing", "State", "Shared UI"]} />
          </ProjectSection>

          <ProjectSection eyebrow="The Interaction" heading="Making pixels come alive.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              React Three Fiber로 Three.js를 React 컴포넌트 트리 안에 들여와, 아바타 커스터마이징
              상태 변화가 바로 3D 렌더링에 반영되도록 연결했습니다. Ready Player Me SDK를 연동해 아바타
              생성·편집 플로우를 구축하고, 반복되는 커스터마이징 컴포넌트를 재사용 가능하게 설계했습니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["React State", "Sync", "3D Rendering"]} />
          </ProjectSection>

          <ProjectSection eyebrow="The Operations" heading="Making data visible.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              React Table과 Chart.js를 기반으로 운영팀을 위한 어드민(CMS) 대시보드를 구축해, 텍스트와
              숫자로만 보이던 데이터를 한눈에 확인할 수 있는 화면으로 바꿨습니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["Dashboard", "Data visualization"]} />
          </ProjectSection>

          <ProjectSection eyebrow="The Collaboration" heading="Growing together.">
            <p className="text-ink leading-relaxed max-w-prose mb-8">
              혼자 시작한 프론트엔드 파트가 4명으로 늘어나는 동안 개발 가이드 문서화와 PoC를 진행했고,
              기획·디자인팀과 협업하며 요구사항을 기술 스펙으로 구체화했습니다. 반응형과 크로스 브라우징
              대응, 퍼포먼스 최적화로 Lighthouse 주요 지표 평균 90점 이상을 유지했습니다.
            </p>
            <ProjectDiagram accent={ACCENT} steps={["1 → 4", "90+"]} />
          </ProjectSection>

          <ProjectTakeaway
            eyebrow="A Little Takeaway"
            statement="Good code is built to grow."
            accent={ACCENT}
            description="1명이 짠 구조 위에서 4명이 계속 일할 수 있어야 좋은 코드라고 생각합니다."
          />
        </div>
      </div>

      <div className="max-w-200 mx-auto">
        <ProjectNavigation nextLabel="AR Navigation Admin." nextHref="/projects/alice-admin" />
        <ProjectClosing />
      </div>
    </main>
  );
}
