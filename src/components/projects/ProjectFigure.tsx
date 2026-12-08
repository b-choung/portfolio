import Image from "next/image";
import { Accent } from "@/types/accent";

interface ProjectFigureProps {
  accent: Accent;
  caption: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * The project's cover (or a gallery figure) — a real screenshot framed by a
 * flat accent-colored band, never a device mockup or heavy shadow. When no
 * real screenshot exists yet, the frame stands alone rather than faking one
 * (same honesty rule as ProjectCard's list-view cover).
 */
export default function ProjectFigure({
  accent,
  caption,
  src,
  alt = "",
  width,
  height,
  className = "",
}: ProjectFigureProps) {
  return (
    <figure className={className}>
      <div className={`accent-${accent} bg-(--accent-bg) rounded-[4px] p-4 md:p-8`}>
        {src && width && height ? (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="w-full h-auto rounded-[4px]"
          />
        ) : (
          <div className="aspect-video" aria-hidden="true" />
        )}
      </div>
      <figcaption className="font-mono text-xs text-muted-foreground mt-3">{caption}</figcaption>
    </figure>
  );
}
