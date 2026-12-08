"use client";

import { useEffect, useState, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";

// The résumé PDF isn't in the project yet (intended path:
// public/resume/resume-ko.pdf, same file the home page's Résumé Download
// section will eventually link to). Until it exists, this button can't open
// a real file, so it surfaces this message instead — swap for a real
// `<a href=... target="_blank" rel="noopener noreferrer">` once it is.
const RESUME_NOT_READY_MESSAGE = "아직 준비 중이에요. 조금만 기다려 주세요!";

/**
 * Minimal editorial header — a wordmark and three text links sitting
 * directly on the page (Paper background, no card/shadow/blur/fixed
 * positioning), sharing Hero's exact horizontal padding and max-width so
 * the two line up precisely at every breakpoint.
 */
export default function NavBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAbout = pathname.startsWith("/about");
  const [workActive, setWorkActive] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const workEl = document.getElementById("work");
      const afterEl = document.getElementById("playground");
      if (!workEl) return;
      const line = window.scrollY + window.innerHeight * 0.35;
      setWorkActive(workEl.offsetTop <= line && !(afterEl && afterEl.offsetTop <= line));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const workIsCurrent = isHome && workActive;

  const handleWorkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    e.preventDefault();
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-background">
      <nav
        aria-label="주요 메뉴"
        className="max-w-300 mx-auto w-full px-6 md:px-10 lg:px-16 py-6 md:py-8 flex items-center justify-between"
      >
        <Link
          href="/"
          className="font-display font-bold text-lg md:text-2xl tracking-[-0.04em] text-ink"
        >
          b-choung.
        </Link>

        {/* The inner group keeps the original Work/About/Notes gap exactly
            as-is; Résumé sits outside it with its own (narrower-on-mobile)
            gap so tightening space for the new button never touches the
            spacing between the three existing links. */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-8 text-xs md:text-sm text-ink">
          <div className="flex items-center gap-4 md:gap-8">
            <Link
              href={isHome ? "#work" : "/#work"}
              onClick={handleWorkClick}
              aria-current={workIsCurrent ? "page" : undefined}
              className="nav-link"
            >
              Work
            </Link>
            <Link href="/about" aria-current={isAbout ? "page" : undefined} className="nav-link">
              About
            </Link>
            <a href={personal.wobbleDoodleUrl} target="_blank" rel="noopener noreferrer" className="nav-link">
              Notes{" "}
              <span className="text-[0.8em]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => window.alert(RESUME_NOT_READY_MESSAGE)}
            aria-label="이력서 PDF 열람 (준비 중)"
            className="inline-flex h-11 items-center gap-1 sm:gap-1.5 rounded-full border border-ink px-3 sm:px-4 text-ink transition-colors duration-200 hover:bg-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Résumé
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
