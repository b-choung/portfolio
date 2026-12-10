import HeroContent from "./HeroContent";
import HeroPlayground from "./HeroPlayground";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col justify-center min-h-[50dvh] px-6 md:px-10 lg:px-16 pt-28 pb-8 sm:pb-28 md:py-32 bg-background">
      <div className="relative mx-auto w-full max-w-300 grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-16 lg:gap-12 items-center">
        <HeroContent />
        <HeroPlayground />
      </div>
    </section>
  );
}
