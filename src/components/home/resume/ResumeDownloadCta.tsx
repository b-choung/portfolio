"use client";

import { useState } from "react";
import { Download } from "lucide-react";

// The résumé PDF isn't ready yet (see completion report for the intended
// path, public/resume/resume-ko.pdf). Rather than link to a file that
// doesn't exist, the button surfaces this message instead — swap this for
// a real `<a href=... download>` once the file is in place.
const NOT_READY_MESSAGE = "아직 준비 중이에요. 조금만 기다려 주세요!";

/**
 * The Résumé CTA — same wobbly hand-drawn pill as DoodleCapsuleLink (Visit
 * button in NotesSection), just as a <button> instead of a link, since it
 * doesn't navigate anywhere yet. Kept as its own small sibling component
 * rather than adding a button mode to DoodleCapsuleLink, which other pages
 * already rely on as a link.
 */
export default function ResumeDownloadCta({ className = "" }: { className?: string }) {
  const [notReadyShown, setNotReadyShown] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setNotReadyShown(true)}
        aria-label="국문 이력서 PDF 다운로드 (준비 중)"
        aria-describedby="resume-not-ready-message"
        className="relative isolate inline-flex items-center gap-2 font-mono uppercase text-ink px-6 py-3 text-[13px] font-bold tracking-[0.1em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
      </button>

      <p
        id="resume-not-ready-message"
        role="status"
        className={`mt-2 text-xs text-muted-foreground transition-opacity duration-200 ${
          notReadyShown ? "opacity-100" : "opacity-0"
        }`}
      >
        {notReadyShown ? NOT_READY_MESSAGE : ""}
      </p>
    </div>
  );
}
