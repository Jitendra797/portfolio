import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { StackSection } from "@/components/home/stack-section";
import { EducationSection } from "@/components/home/education-section";
import { ContactSection } from "@/components/home/contact-section";

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl divide-y divide-border/60 px-4 sm:px-6">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <StackSection />
      <EducationSection />
      <ContactSection />
    </div>
  );
}
