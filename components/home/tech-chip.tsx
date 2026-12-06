import { techIcons } from "@/data/stack_data";

type TechChipProps = {
  name: string;
  showIcon?: boolean;
};

export function TechChip({ name, showIcon = false }: TechChipProps) {
  const tech = showIcon ? techIcons[name] : undefined;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-1 font-mono text-xs text-muted-foreground">
      {tech && (
        // The site is dark-only, so use the white variant where a logo has one.
        // Lazy loading keeps offscreen icons out of the initial page load.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={tech.darkIcon ?? tech.icon}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-3.5 w-3.5 object-contain"
        />
      )}
      {name}
    </span>
  );
}
