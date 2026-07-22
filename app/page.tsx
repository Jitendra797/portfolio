import { HeroSection } from "@/components/home/hero-section";
import { AchievementsSection } from "@/components/home/achievements-section";
import { ContactSection } from "@/components/home/contact-section";
import { Footer } from "@/components/home/footer";
import { ProfileHeader } from "@/components/profile/profile-header";
import { EducationSection } from "@/components/profile/education-section";
import { ExperienceSection } from "@/components/profile/experience-section";
import { SkillsSection } from "@/components/profile/skills-section";
import { CertificationsSection } from "@/components/profile/certifications-section";
import { ProjectsSection } from "@/components/projects-section";

export default function Page() {
  return (
    <>
      <div className="container mx-auto py-12 px-4 md:px-6 space-y-20">
        <section id="home" className="scroll-mt-20">
          <HeroSection />
        </section>

        <section id="profile" className="scroll-mt-20">
          <ProfileHeader />
        </section>

        <section id="experience" className="scroll-mt-20">
          <ExperienceSection />
        </section>

        <section id="projects" className="scroll-mt-20">
          <ProjectsSection />
        </section>

        <section id="skills" className="scroll-mt-20">
          <SkillsSection />
        </section>

        <section id="certificates" className="scroll-mt-20">
          <CertificationsSection />
        </section>

        <section id="education" className="scroll-mt-20">
          <EducationSection />
        </section>

        <section id="achievements" className="scroll-mt-20">
          <AchievementsSection />
        </section>

        <section id="contact" className="scroll-mt-20">
          <ContactSection />
        </section>
      </div>
      <Footer />
    </>
  );
}
