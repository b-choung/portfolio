"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMail, FiCopy, FiCheck } from "react-icons/fi";
import SectionWrapper from "@/components/common/SectionWrapper";
import DoodleUnderline from "@/components/common/DoodleUnderline";
import DoodleHeart from "@/components/common/DoodleHeart";
import DoodleBrushHighlight from "@/components/common/DoodleBrushHighlight";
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
    <SectionWrapper paddingTop="pt-10 md:pt-14">
      {/* Heading block spans the full section width — not boxed into the
          email/illustration columns below, so "Let's make something."
          keeps one line at desktop sizes instead of fighting a 55% column. */}
      <div className="md:mb-0 sm:mb-6">
        <h2 className="relative inline-block font-display font-bold text-[34px] sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.1] tracking-tight text-ink">
          Let&apos;s make{" "}
          <span className="relative inline-block">
            something.
            <DoodleUnderline className="absolute left-0 -bottom-3 w-full h-4" />
          </span>
        </h2>

        <p className="font-hand text-xl md:text-2xl text-muted-foreground mt-4">
          <span className="inline-flex items-center gap-2">
            always happy to chat
            <DoodleHeart size={18} />
          </span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-end gap-12 md:gap-8">
        <div className="md:w-[55%]">
          <div className="mb-8">
            <span className="relative inline-block">
              <DoodleBrushHighlight color="var(--lime)">
                <span className="font-display font-medium text-xl sm:text-[26px] md:text-[32px] text-ink break-all">
                  {personal.email}
                </span>
              </DoodleBrushHighlight>
            </span>
          </div>

          <div className="flex gap-3">
            <Magnetic>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-ink/30 text-sm hover:border-ink hover:bg-muted transition-colors"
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
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-primary-foreground bg-primary hover:opacity-90 transition-opacity"
              >
                <FiMail size={15} />
                메일 보내기
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="md:w-[45%] flex justify-center md:justify-end">
          <Image
            src="/doodles/doodle-laptop-coffee.png"
            alt=""
            loading="eager"
            width={594}
            height={321}
            className="w-full max-w-75 sm:max-w-95 md:max-w-125 h-auto"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
