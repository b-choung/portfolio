"use client";

import { useEffect, useState, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personal } from "@/data/personal";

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

        <div className="flex items-center gap-4 md:gap-8 text-xs md:text-sm text-ink">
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
      </nav>
    </header>
  );
}
