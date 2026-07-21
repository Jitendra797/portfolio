import { Badge } from "@/components/ui/badge";
import { skills } from "@/data/home_data";

export function SkillsSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-8 text-center">What I Do</h2>
      <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
        {skills.flatMap((category) => category.skills).map((skill, index) => (
          <Badge key={index} className="text-sm px-3 py-1">
            {skill}
          </Badge>
        ))}
      </div>
    </section>
  );
}
