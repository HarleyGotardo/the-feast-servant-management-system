import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MinistryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export function MinistryCard({ title, description, icon: Icon, accent }: MinistryCardProps) {
  return (
    <Card className="overflow-hidden border-transparent bg-white/90 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg">
      <CardHeader className="flex flex-col gap-4 p-6">
        <div className={cn("inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br text-white", accent)}>
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 px-6 pb-6 pt-0 text-sm text-zinc-700">
        <CardDescription>{description}</CardDescription>
        <Button variant="outline" size="sm">
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
}
