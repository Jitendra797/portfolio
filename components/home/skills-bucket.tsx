import { heroTechIcons } from "@/data/home_data";

function getIconLayout(count: number) {
  const cols = Math.ceil(Math.sqrt(count * 1.2));
  const rows = Math.ceil(count / cols);

  return Array.from({ length: count }, (_, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const jitterX = ((index * 37) % 7) - 3;
    const jitterY = ((index * 53) % 7) - 3;
    const size = 32 + ((index * 11) % 12);

    return {
      top: `${(row / Math.max(rows - 1, 1)) * 78 + 4 + jitterY}%`,
      left: `${(col / Math.max(cols - 1, 1)) * 82 + 4 + jitterX}%`,
      size,
    };
  });
}

export function SkillsBucket() {
  const positions = getIconLayout(heroTechIcons.length);

  return (
    <div className="relative h-72 w-full sm:h-80 md:h-96">
      <div
        aria-hidden
        className="absolute inset-[8%] rounded-full bg-muted/40 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/5 blur-3xl"
      />

      {heroTechIcons.map((tech, index) => {
        const pos = positions[index];
        return (
          <div
            key={tech.name}
            className="absolute transition-transform duration-300 hover:z-10 hover:scale-110"
            style={{
              top: pos.top,
              left: pos.left,
              width: pos.size,
              height: pos.size,
            }}
            title={tech.name}
          >
            <div className="flex h-full w-full items-center justify-center rounded-xl border border-border/60 bg-background/80 p-1.5 shadow-sm backdrop-blur-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tech.icon}
                alt={tech.name}
                className="h-full w-full object-contain opacity-80 dark:invert"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
