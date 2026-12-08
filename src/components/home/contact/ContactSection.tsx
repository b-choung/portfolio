"use client";

import { useState } from "react";
import { FiMail, FiCopy, FiCheck, FiGithub } from "react-icons/fi";
import SectionWrapper from "@/components/common/SectionWrapper";
import Doodle from "@/components/common/Doodle";
import Magnetic from "@/components/common/Magnetic";
import { personal } from "@/data/personal";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SectionWrapper accent="butter">
      {/* Annotated heading — a short handwritten note beside the title */}
      <div className="mb-14">
        <h2 className="font-display font-semibold text-4xl md:text-5xl tracking-tight text-foreground inline-block">
          Let&apos;s make something.
        </h2>
        <Doodle variant="scribble" width={50} className="inline-block align-middle ml-2 text-muted-foreground" />
        <p className="font-hand text-xl text-muted-foreground mt-2">always happy to chat</p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-16 pb-10 border-b border-border">
        <span className="font-display font-medium text-3xl md:text-4xl text-foreground break-all">
          {personal.email}
        </span>

        <div className="flex gap-3 sm:ml-auto">
          <Magnetic>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/30 text-sm hover:border-ink hover:bg-muted transition-colors"
            >
              {copied ? (
                <>
                  <FiCheck size={15} />
                  복사됨
                </>
              ) : (
                <>
                  <FiCopy size={15} />
                  복사
                </>
              )}
            </button>
          </Magnetic>

          <Magnetic>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-primary-foreground bg-primary hover:opacity-90 transition-opacity"
            >
              <FiMail size={15} />
              메일 보내기
            </a>
          </Magnetic>
        </div>
      </div>

      <footer className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-hand text-xl text-muted-foreground">{personal.signature}</p>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <FiGithub size={15} /> GitHub
          </a>
          <a
            href={personal.wobbleDoodleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Wobble Doodle
          </a>
        </div>
      </footer>
    </SectionWrapper>
  );
}
