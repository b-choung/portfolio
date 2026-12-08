import { notFound } from "next/navigation";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "@/data/projects";
import BackButton from "@/components/projects/BackButton";
import ProjectImages from "@/components/projects/ProjectImages";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return { title: project ? `${project.title} | Portfolio` : "Not Found" };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const categoryLabel = project.category === "company" ? "회사 프로젝트" : "개인 프로젝트";

  return (
    <main className="flex-1 px-6 pt-12 pb-24 max-w-3xl mx-auto w-full">
      <BackButton />

      {/* Header — open, no card */}
      <div className="flex items-center gap-3 mb-3 font-mono text-xs text-muted-foreground tracking-widest uppercase">
        <span>{categoryLabel}</span>
        <span aria-hidden>·</span>
        <span>{project.period}</span>
      </div>
      <h1
        className="font-display font-semibold text-4xl md:text-5xl tracking-tight text-foreground mb-4"
        style={{ viewTransitionName: `project-title-${project.id}` } as React.CSSProperties}
      >
        {project.title}
      </h1>
      <div className="flex gap-4 mb-10">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <FiGithub size={15} /> GitHub
          </a>
        )}
        {project.deployUrl && (
          <a
            href={project.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <FiExternalLink size={15} /> 배포 링크
          </a>
        )}
      </div>

      {/* Overview — plain prose */}
      <p className="text-foreground text-lg leading-relaxed border-t border-border pt-10">
        {project.longDescription ?? project.description}
      </p>

      {project.images && project.images.length > 0 && <ProjectImages images={project.images} />}

      {/* Highlights — annotated list, no box */}
      {project.highlights && project.highlights.length > 0 && (
        <div className="border-t border-border pt-10 mt-10">
          <p className="font-mono text-xs text-muted-foreground tracking-[0.2em] uppercase mb-5">
            Highlights
          </p>
          <ul className="space-y-3">
            {project.highlights.map((item, i) => (
              <li key={i} className="flex gap-3 text-foreground leading-relaxed">
                <span className="text-muted-foreground shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tech stack — plain text, no badges */}
      <div className="border-t border-border pt-10 mt-10">
        <p className="font-mono text-xs text-muted-foreground tracking-[0.2em] uppercase mb-3">
          Tech Stack
        </p>
        <p className="text-foreground">{project.techStack.join(" · ")}</p>
      </div>
    </main>
  );
}
