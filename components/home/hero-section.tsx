import { Button } from "@/components/ui/button";
import { socialLinks } from "@/data/home_data";

export function HeroSection() {
  const profiles = socialLinks.filter((link) => link.name !== "Email");

  return (
    <section
      id="home"
      className="flex scroll-mt-20 items-center justify-center py-16 md:min-h-[calc(70vh-3.5rem)] md:py-20"
    >
      <div className="space-y-6 text-center">
        {/* On phones the line break keeps "I'm Jitendra" together. */}
        <h1 className="text-[2.5rem] font-bold leading-[1.1] sm:text-5xl">
          Namasthe,{" "}
          <br className="sm:hidden" />
          I&apos;m Jitendra
        </h1>

        <p className="mx-auto max-w-2xl text-balance text-lg text-muted-foreground md:text-xl">
          <span className="font-medium text-foreground">Software engineer</span>{" "}
          {/* U+2011 non-breaking hyphen keeps "full-stack" on one line. */}
          building scalable full‑stack web apps with React, Next.js and AWS.
        </p>

        <div>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-xl">
            &quot;I always believe in{" "}
            <span className="whitespace-nowrap">
              &apos;యద్భావం తద్భవతి&apos;.&quot;
            </span>
          </p>
          <p className="mt-2 text-sm italic text-muted-foreground/70">
            As you think, so you become.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          {/* 44px tall on phones for easier tapping, 40px from sm up. */}
          <Button asChild className="h-11 sm:h-10">
            <a
              href="/Jitendra.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
          </Button>
          {profiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <Button
                key={profile.name}
                variant="outline"
                size="icon"
                asChild
                className="h-11 w-11 sm:h-10 sm:w-10"
              >
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={profile.name}
                >
                  <Icon className="h-4 w-4" />
                </a>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
