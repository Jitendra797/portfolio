import { Card, CardContent } from "@/components/ui/card";
import { SkillSection } from "@/components/skill-section";
import { skillCategories } from "@/data/profile_data";

export function SkillsSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Skills & Tools</h2>
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-6 md:grid-cols-2">
            {skillCategories.map((category, index) => (
              <SkillSection key={index} {...category} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
