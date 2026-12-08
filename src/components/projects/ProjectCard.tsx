import Image from "next/image";
import { Project } from "@/types/project";
import ViewTransitionLink from "@/components/common/ViewTransitionLink";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** Image-led card for Playground. Real screenshot when we have one; a flat
 * lavender cover (per DESIGN_SYSTEM's "project cover" color) otherwise —
 * never a fabricated placeholder image. */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  const cover = project.images?.[0];
  const tilt =
    index % 2 === 0 ? "group-hover:-rotate-1" : "group-hover:rotate-1";

  return (
    <ViewTransitionLink
      href={`/projects/${project.id}`}
      className="group block"
    >
      <div
        className={`relative aspect-4/3 overflow-hidden rounded-xl mb-4 transition-transform duration-300 ${tilt}`}
      >
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="accent-lavender w-full h-full bg-(--accent-bg) flex items-center justify-center">
            <span className="font-display font-semibold text-3xl text-ink/70">
              {String(index).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>

      <span className="font-hand text-sm text-muted-foreground -rotate-2 inline-block mb-1">
        lab note #{String(index).padStart(2, "0")}
      </span>
      <h3
        className="font-display font-semibold text-lg text-foreground"
        style={
          {
            viewTransitionName: `project-title-${project.id}`,
          } as React.CSSProperties
        }
      >
        {project.title}
      </h3>
      <p className="text-sm text-muted-foreground font-semibold leading-relaxed mt-1 mb-2">
        {project.description}
      </p>
      <p className="mb-4 text-xs text-muted-foreground">
        {project.longDescription}
      </p>
      <p className="flex gap-2 flex-wrap text-xs font-mono text-muted-foreground tracking-wide">
        {project.keywords.map((keyword, index) => (
          <span
            key={index}
            className="bg-muted text-muted-foreground px-2 py-1 rounded-md font-medium"
          >
            {keyword}
          </span>
        ))}
      </p>
    </ViewTransitionLink>
  );
}
