import { ReactNode } from "react";

interface DoodleAnnotationProps {
  children: ReactNode;
  className?: string;
  rotate?: number;
}

/** Short handwritten note in Caveat — the one hand-lettered voice shared by Hero and About. */
export default function DoodleAnnotation({ children, className = "", rotate = -3 }: DoodleAnnotationProps) {
  return (
    <span
      className={`font-hand text-muted-foreground inline-block ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
