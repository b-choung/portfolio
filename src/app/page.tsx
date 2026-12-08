import HeroSection from "@/components/home/hero/HeroSection";
import SelectedWorkSection from "@/components/home/work/SelectedWorkSection";
import PlaygroundSection from "@/components/home/playground/PlaygroundSection";
import AboutPreviewSection from "@/components/home/about-preview/AboutPreviewSection";
import NotesSection from "@/components/home/notes/NotesSection";
import ResumeDownloadSection from "@/components/home/resume/ResumeDownloadSection";
import ContactSection from "@/components/home/contact/ContactSection";
import Footer from "@/components/home/footer/Footer";
import Reveal from "@/components/common/Reveal";
import { projects } from "@/data/projects";

export default function Home() {
  const companyProjects = projects.filter((p) => p.category === "company");
  const personalProjects = projects.filter((p) => p.category === "personal");

  return (
    <main className="flex-1">
      <div id="hero">
        <HeroSection />
      </div>

      <div id="work">
        <Reveal>
          <SelectedWorkSection projects={companyProjects} />
        </Reveal>
      </div>

      <div id="playground">
        <Reveal>
          <PlaygroundSection projects={personalProjects} />
        </Reveal>
      </div>

      <Reveal>
        <AboutPreviewSection />
      </Reveal>

      <Reveal>
        <NotesSection />
      </Reveal>

      <Reveal>
        <ResumeDownloadSection />
      </Reveal>

      <div id="contact">
        <Reveal>
          <ContactSection />
        </Reveal>
      </div>

      <Reveal>
        <Footer />
      </Reveal>
    </main>
  );
}
