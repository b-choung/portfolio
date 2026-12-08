import { Project } from "@/types/project";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import ViewTransitionLink from "@/components/common/ViewTransitionLink";

interface ProjectRowProps {
  project: Project;
  isLast: boolean;
}

/** Editorial list row — no card, no badges. For Selected Work (no cover images yet). */
export default function ProjectRow({ project, isLast }: ProjectRowProps) {
  return (
    <article
      className={`pr-5 py-8 first:pt-0 ${isLast ? "" : "border-b border-border"}`}
    >
      <p className="pb-3 pl-0.5 font-mono text-xs text-muted-foreground tracking-widest">
        {project.intro?.join(" · ")}
      </p>
      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-3">
        <h3
          className="font-display font-semibold text-2xl md:text-3xl text-foreground"
          style={
            {
              viewTransitionName: `project-title-${project.id}`,
            } as React.CSSProperties
          }
        >
          <ViewTransitionLink
            href={`/projects/${project.id}`}
            className="ink-underline"
          >
            {project.title}
          </ViewTransitionLink>
        </h3>
        <div className="flex items-center gap-3 shrink-0 font-mono text-xs text-muted-foreground tracking-widest">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={15} />
            </a>
          )}
          {project.deployUrl && (
            <a
              href={project.deployUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
              aria-label="배포 링크"
            >
              <FiExternalLink size={15} />
            </a>
          )}
          <span>{project.period}</span>
        </div>
      </div>
      <p className="text-muted-foreground font-semibold leading-relaxed max-w-2xl mb-2">
        {project.description}
      </p>
      <p className="text-sm text-muted-foreground">{project.longDescription}</p>
      <div>
        {project.keywords && project.keywords.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {project.keywords.map((keyword, index) => (
              <span
                key={index}
                className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-xs font-medium"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
