import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function FeatureCard({ title, description, icon: Icon }: FeatureCardProps) {
  return (
    <Card className="group overflow-hidden border-transparent bg-white/90 transition hover:-translate-y-1 hover:border-amber-200 hover:bg-amber-50/70">
      <CardHeader className="space-y-4 p-6">
        <div className={cn("inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-amber-100 text-amber-700")}>
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 px-6 pb-6 text-sm text-zinc-700">{description}</CardContent>
    </Card>
  );
}
