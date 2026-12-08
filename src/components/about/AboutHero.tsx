import Image from "next/image";
import SectionWrapper from "@/components/common/SectionWrapper";
import ProfileScrapbook from "./ProfileScrapbook";

const LIME_HIGHLIGHT_STYLE: React.CSSProperties = {
  backgroundImage: "url(/images/about/doodles/highlight-lime.svg)",
  backgroundRepeat: "no-repeat",
  backgroundSize: "100% 58%",
  backgroundPosition: "0 78%",
  paddingInline: "3px",
  WebkitBoxDecorationBreak: "clone",
  boxDecorationBreak: "clone",
};

export default function AboutHero() {
  return (
    <SectionWrapper accent="butter" spacing="tight">
      <div className="grid grid-cols-1 lg:grid-cols-[58%_1fr] gap-10 lg:gap-16 items-start">
        <div>
          {/* Eyebrow */}
          <div className="mb-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground mb-1.5">
              A Little About Me
            </p>
            <Image
              src="/images/about/doodles/underline-lavender.svg"
              alt=""
              aria-hidden="true"
              width={240}
              height={12}
              className="w-26 h-1.5 pointer-events-none"
            />
          </div>

          {/* Main headline */}
          <h1 className="relative font-display font-semibold text-5xl md:text-6xl tracking-tight text-foreground mb-6">
            Hello, I&apos;m a
            <br />
            <span className="relative inline-block isolate">
              <Image
                src="/images/about/doodles/highlight-lavender.svg"
                alt=""
                aria-hidden="true"
                width={400}
                height={48}
                className="absolute left-[-2%] bottom-[1%] w-[104%] h-[60%] -z-10 pointer-events-none"
              />
              curious maker.
              <Image
                src="/images/about/doodles/accent-rays.svg"
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                className="hidden sm:block absolute -top-2.5 -right-11 w-10 h-auto pointer-events-none"
              />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-muted-foreground text-lg mb-6">
            A little bit of code,{" "}
            <span className="relative inline-block">
              a little bit of whimsy.
              <Image
                src="/images/about/doodles/underline-lavender.svg"
                alt=""
                aria-hidden="true"
                width={240}
                height={12}
                className="absolute left-0 -bottom-1.5 w-full h-1.5 pointer-events-none"
              />
            </span>
          </p>

          {/* Introduction */}
          <div className="text-foreground text-md leading-[1.75] max-w-xl space-y-5">
            <p>좋은 질문 하나가 재미있는 무언가의 시작이라고 믿습니다.</p>
            <p>
              &lsquo;왜 이렇게 동작할까?&rsquo;, &lsquo;조금 더 나은 방법은
              없을까?&rsquo;, 때로는 &lsquo;이런 것도 만들어 볼 수 있지
              않을까?&rsquo;라는 질문에서 출발하는 프론트엔드 개발자입니다.
            </p>
            <p>
              복잡한 문제에서 질서를 찾고, 막연한 아이디어에 구체적인 형태를
              부여하는 일을 좋아합니다. 작은 불편함을 발견하면 직접 해결책을
              만들어 보고, 새로운 기술을 만나면 저만의 방식으로 실험해
              봅니다. 그렇게 시작된 호기심이 누군가에게 유용한 경험으로
              이어질 때 가장 큰 즐거움을 느낍니다.
            </p>
            <p>
              <span style={LIME_HIGHLIGHT_STYLE}>
                코드는 견고하게, 생각은 유연하게.
              </span>{" "}
              함께 일하는 사람에게는 명확함을, 사용하는 사람에게는 편안함을,
              만드는 과정에는 작은 장난기를 더하고 싶습니다.
            </p>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ProfileScrapbook />
        </div>
      </div>

      <Image
        src="/images/about/doodles/divider-wave.svg"
        alt=""
        aria-hidden="true"
        width={720}
        height={12}
        className="w-full h-3 mt-10 md:mt-12 pointer-events-none"
      />
    </SectionWrapper>
  );
}
