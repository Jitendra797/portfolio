import { Button } from "@/components/ui/button";
import { SkillsBucket } from "@/components/home/skills-bucket";
import { CodeTerminal } from "@/components/home/code-terminal";

export function HeroSection() {
  return (
    <section className="space-y-12">
      <div className="space-y-6 text-center">
        <h1 className="text-5xl font-bold">Namasthe, I&apos;m Jitendra</h1>
        <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
          &quot;I always believe in &apos;యద్భావం తద్భవతి&apos;.&quot;
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="outline" asChild>
            <a
              href="/Jitendra.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
          </Button>
          <Button asChild>
            <a href="#projects">See My Work</a>
          </Button>
        </div>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
        <SkillsBucket />
        <CodeTerminal />
      </div>
    </section>
  );
}
