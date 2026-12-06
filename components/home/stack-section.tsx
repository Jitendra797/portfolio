import { Section } from "@/components/home/section";
import { TechChip } from "@/components/home/tech-chip";
import { stackGroups } from "@/data/stack_data";

export function StackSection() {
  return (
    <Section id="stack" index="04" label="Stack" title="Tools I work with">
      <dl className="divide-y divide-border border-y border-border">
        {stackGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-2.5 py-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6 sm:py-5"
          >
            <dt className="text-sm font-medium sm:pt-1">{group.title}</dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <TechChip key={item} name={item} showIcon />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
