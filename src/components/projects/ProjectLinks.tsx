import { FiGithub, FiExternalLink } from "react-icons/fi";

/** Live demo / GitHub — real links only, shown for projects that have them. */
export default function ProjectLinks({ deployUrl, githubUrl }: { deployUrl?: string; githubUrl?: string }) {
  if (!deployUrl && !githubUrl) return null;

  return (
    <div className="flex flex-wrap gap-3 mb-10">
      {deployUrl && (
        <a
          href={deployUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground text-sm font-medium px-4 py-2 hover:opacity-90 transition-opacity"
        >
          <FiExternalLink size={14} aria-hidden="true" /> Live demo <span aria-hidden="true">↗</span>
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-ink/30 text-sm font-medium px-4 py-2 hover:border-ink hover:bg-muted transition-colors"
        >
          <FiGithub size={14} aria-hidden="true" /> GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}
