import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";

export function StoriesSection() {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold">Stories</h2>
      <Card className="max-w-2xl mx-auto">
        <CardContent className="flex flex-col items-center justify-center p-12 text-center space-y-4">
          <Clock className="h-12 w-12 text-muted-foreground animate-pulse" />
          <h3 className="text-2xl sm:text-3xl font-bold">
            Stories Coming Soon
          </h3>
          <p className="text-muted-foreground">
            Stay tuned for interesting stories about my journey and experiences
            in software development.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
