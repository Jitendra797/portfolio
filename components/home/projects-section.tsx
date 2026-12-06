import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "@/components/home/section";
import { TechChip } from "@/components/home/tech-chip";
import {
  featuredProjects,
  githubProfile,
  otherProjects,
} from "@/data/projects_data";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ProjectsSection() {
  return (
    <Section id="projects" index="03" label="Projects" title="Things I've built">
      <div className="grid gap-4 sm:grid-cols-2">
        {featuredProjects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-2xl border border-border bg-muted/20 p-6 transition-colors hover:border-emerald-500/40 hover:bg-muted/40"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-semibold">
                <a
                  href={project.githubUrl}
                  {...external}
                  // Taller tap area without shifting the layout.
                  className="-my-3 inline-block py-3 hover:underline"
                >
                  {project.title}
                </a>
              </h3>
              <a
                href={project.githubUrl}
                {...external}
                aria-label={`${project.title} source code on GitHub`}
                // Padding plus matching negative margin: 44px tap area, same look.
                className="-m-3 p-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
            {project.period && (
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {project.period}
              </p>
            )}
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <TechChip key={tech} name={tech} showIcon />
              ))}
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-12 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Other projects
      </h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {otherProjects.map((project) => (
          <li key={project.title}>
            <a
              href={project.githubUrl}
              {...external}
              className="group flex items-center justify-between gap-4 py-4"
            >
              <div className="min-w-0">
                <p className="font-medium transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {project.title}
                </p>
                <p className="text-sm text-muted-foreground sm:truncate">
                  {project.description}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </a>
          </li>
        ))}
      </ul>

      <a
        href={githubProfile}
        {...external}
        className="mt-3 inline-flex items-center gap-1 py-3 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
      >
        See all repositories on GitHub
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </Section>
  );
}
