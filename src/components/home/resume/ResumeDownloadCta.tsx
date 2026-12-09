import { Download } from "lucide-react";
import { resume } from "@/data/resume";

/**
 * The Résumé CTA — same wobbly hand-drawn pill as DoodleCapsuleLink (Visit
 * button in NotesSection), just as a real download `<a>` instead of a
 * navigation link. Kept as its own small sibling component rather than
 * adding a download mode to DoodleCapsuleLink, which other pages already
 * rely on as a plain link. No client-side JS needed — the browser handles
 * the download attribute on its own.
 */
export default function ResumeDownloadCta({ className = "" }: { className?: string }) {
  return (
    <a
      href={resume.href}
      download={resume.filename}
      aria-label="국문 이력서 PDF 다운로드"
      className={`relative isolate inline-flex items-center gap-2 font-mono uppercase text-ink px-6 py-3 text-[13px] font-bold tracking-[0.1em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      <svg
        viewBox="0 0 220 56"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 -z-10 w-full h-full"
        style={{ pointerEvents: "none" }}
      >
        <path
          d="M18 4 Q110 -3 202 5 Q218 14 215 28 Q218 42 200 50 Q110 58 16 50 Q2 40 4 27 Q1 14 18 4 Z"
          fill="var(--lavender)"
          stroke="var(--ink)"
          strokeWidth={2}
        />
      </svg>
      <Download size={16} aria-hidden="true" />
      Résumé
    </a>
  );
}
