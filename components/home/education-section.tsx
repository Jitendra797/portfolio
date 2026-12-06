import { GraduationCap, Trophy, Users } from "lucide-react";
import { Section } from "@/components/home/section";
import { education, highlights } from "@/data/profile_data";

const highlightIcons = [Users, Trophy];

export function EducationSection() {
  return (
    <Section
      id="education"
      index="05"
      label="Education"
      title="Education and highlights"
    >
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="rounded-2xl border border-border bg-muted/20 p-6">
          <GraduationCap
            className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
            aria-hidden
          />
          <h3 className="mt-4 font-semibold">{education.degree}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {education.school}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-muted-foreground">
              {education.period}
            </span>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {education.grade}
            </span>
          </div>
        </div>

        <ul className="space-y-6">
          {highlights.map((highlight, index) => {
            const Icon = highlightIcons[index % highlightIcons.length];
            return (
              <li key={highlight.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/30">
                  <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
                </span>
                <div>
                  <p className="font-medium">{highlight.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {highlight.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
