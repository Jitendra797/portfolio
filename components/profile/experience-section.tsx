import { Card, CardContent } from "@/components/ui/card";
import { TimelineItem } from "@/components/timeline-item";
import { experiences } from "@/data/profile_data";

export function ExperienceSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Experience</h2>
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {experiences.map((experience, index) => (
              <TimelineItem key={index} {...experience} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
