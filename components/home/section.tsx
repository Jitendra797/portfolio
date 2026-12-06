import { Reveal } from "@/components/home/reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  children: React.ReactNode;
};

// Stacked on small screens; on large screens the heading sits in a left
// column and stays pinned while the section's content scrolls past.
export function Section({ id, index, label, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 py-12 sm:py-16 md:py-24">
      <Reveal>
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {index} · {label}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
              {title}
            </h2>
          </div>
          <div>{children}</div>
        </div>
      </Reveal>
    </section>
  );
}
