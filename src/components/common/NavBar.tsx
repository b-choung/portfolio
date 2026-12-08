"use client";

import { useEffect, useState, MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "playground", label: "Playground" },
];

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const isAbout = pathname.startsWith("/about");
  const [active, setActive] = useState("");
  const [scrolledPastTop, setScrolledPastTop] = useState(false);
  const scrolled = scrolledPastTop || !isHome;

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setScrolledPastTop(window.scrollY > 8);

      const line = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= line) current = id;
      }
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isHome) return;
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinkClass = (isActive: boolean) =>
    `px-3.5 py-1.5 rounded-full text-sm transition-colors ${
      isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background border-b border-border" : "border-b border-transparent"
      }`}
    >
      <nav className="max-w-300 mx-auto w-full px-6 md:px-10 h-16 flex items-center justify-between">
        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-2 shrink-0"
          aria-label="홈으로"
        >
          <span className="font-display font-semibold text-base tracking-tight">b-choung.</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {SECTIONS.map(({ id, label }) => (
            <Link
              key={id}
              href={isHome ? `#${id}` : `/#${id}`}
              onClick={(e) => handleNavClick(e, id)}
              className={navLinkClass(active === id)}
            >
              {label}
            </Link>
          ))}
          <Link href="/about" className={navLinkClass(isAbout)}>
            About
          </Link>
        </div>

        <button
          onClick={() => {
            if (isHome) {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            } else {
              router.push("/#contact");
            }
          }}
          className="inline-flex items-center rounded-full bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 hover:opacity-90 transition-opacity shrink-0"
        >
          Contact
        </button>
      </nav>
    </header>
  );
}
