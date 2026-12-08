import { ReactNode } from "react";

interface ProjectBodyTextProps {
  /** A short, bold opening line — omit for a single plain paragraph. */
  lead?: ReactNode;
  children: ReactNode;
  /** False when this is the last element in its ProjectSection (no diagram/
   * gallery follows), so no trailing margin is added. Defaults to true. */
  spaced?: boolean;
}

/**
 * The paragraph pattern every ProjectSection body repeats: an optional bold
 * one-line lead followed by the full explanation paragraph, both in the
 * same ink/leading/max-width. Pulled out once it started repeating across
 * every case study, so the styling never drifts between projects.
 */
export default function ProjectBodyText({ lead, children, spaced = true }: ProjectBodyTextProps) {
  return (
    <>
      {lead && <p className="text-ink font-semibold leading-relaxed max-w-prose mb-8">{lead}</p>}
      <p className={`text-ink leading-relaxed max-w-prose ${spaced ? "mb-8" : ""}`}>{children}</p>
    </>
  );
}
