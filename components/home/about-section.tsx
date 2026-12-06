import Image from "next/image";
import { Section } from "@/components/home/section";
import { about } from "@/data/profile_data";

export function AboutSection() {
  return (
    <Section id="about" index="01" label="About" title="About me">
      <div className="grid items-start gap-6 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8">
        {/* Phones: small photo beside the name. Larger screens: photo column. */}
        <div className="flex items-center gap-4 sm:block">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border sm:h-40 sm:w-40">
            <Image
              src={about.photo}
              alt={about.name}
              fill
              sizes="(min-width: 640px) 160px, 80px"
              className="object-cover"
            />
          </div>
          <p className="text-lg font-semibold sm:hidden">{about.name}</p>
        </div>

        {/* flex gap (not space-y) so the phone-hidden name adds no spacing. */}
        <div className="flex flex-col gap-6">
          <p className="hidden text-lg font-semibold sm:block">{about.name}</p>

          <div className="space-y-4 leading-relaxed text-muted-foreground">
            {about.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="grid grid-cols-3 gap-2 sm:gap-3">
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-border bg-muted/30 px-3 py-2.5 sm:px-4 sm:py-3"
              >
                <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 text-sm font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
