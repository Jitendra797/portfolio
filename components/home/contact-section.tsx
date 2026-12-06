import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/home/section";
import { email, socialLinks } from "@/data/home_data";

export function ContactSection() {
  const profiles = socialLinks.filter((link) => link.name !== "Email");

  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      title="Let's build something together"
    >
      <div className="rounded-2xl border border-border bg-muted/20 px-6 py-10 text-center sm:px-12">
        <p className="mx-auto max-w-md leading-relaxed text-muted-foreground">
          Whether it&apos;s a role, a project or just a hello, my inbox is
          open. I&apos;ll get back to you as soon as I can.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild className="h-11 sm:h-10">
            <a href={`mailto:${email}`}>
              <Mail className="mr-2 h-4 w-4" />
              Email me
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

        <p className="mt-4 font-mono text-xs text-muted-foreground">{email}</p>
      </div>
    </Section>
  );
}
