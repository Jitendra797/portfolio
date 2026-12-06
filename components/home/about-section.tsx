import Image from "next/image";
import { Section } from "@/components/home/section";
import { about } from "@/data/profile_data";

export function AboutSection() {
  return (
    <Section id="about" index="01" label="About" title="About me">
      <div className="grid items-start gap-6 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
        {/* Phones: small square photo beside the name. Larger screens: a 4:5
            portrait column (the photo's own shape, so nothing is cropped). */}
        <div className="flex items-center gap-4 sm:block">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border sm:h-[200px] sm:w-40 lg:h-[250px] lg:w-[200px]">
            <Image
              src={about.photo}
              alt={about.name}
              fill
              sizes="(min-width: 1024px) 200px, (min-width: 640px) 160px, 80px"
              // In the square phone crop, keep some space above the hair.
              className="object-cover object-[center_40%]"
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
