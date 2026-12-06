import { Section } from "@/components/home/section";
import { TechChip } from "@/components/home/tech-chip";
import { experience } from "@/data/profile_data";

function PromotedBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`rounded-full bg-emerald-500/10 px-2 py-0.5 font-sans text-xs font-medium text-emerald-700 dark:text-emerald-400 ${className}`}
    >
      Promoted
    </span>
  );
}

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title="Where I've worked"
    >
      <ol className="space-y-12">
        {experience.map((company, companyIndex) => (
          <li key={company.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{company.company}</h3>
              <span className="text-sm text-muted-foreground">
                {company.location}
              </span>
            </div>

            <ol className="mt-5 space-y-8 border-l border-border pl-6">
              {company.roles.map((role, roleIndex) => {
                const isCurrent = companyIndex === 0 && roleIndex === 0;
                const wasPromoted =
                  roleIndex === 0 && company.roles.length > 1;

                return (
                  <li key={role.title} className="relative">
                    <span
                      aria-hidden
                      className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-background ${
                        isCurrent ? "bg-emerald-500" : "bg-muted-foreground/40"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      {/* The badge sits beside the title from sm up and on the
                          date line on phones, so the header stays two lines. */}
                      <p className="flex flex-wrap items-center gap-2 font-medium">
                        {role.title}
                        {wasPromoted && (
                          <PromotedBadge className="hidden sm:inline-flex" />
                        )}
                      </p>
                      <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                        {wasPromoted && <PromotedBadge className="sm:hidden" />}
                        {role.period}
                      </p>
                    </div>

                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {role.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {role.stack.map((tech) => (
                        <TechChip key={tech} name={tech} />
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
    </Section>
  );
}
