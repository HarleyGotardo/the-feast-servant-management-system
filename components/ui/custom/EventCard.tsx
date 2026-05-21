import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface EventCardProps {
  title: string;
  date: string;
  location: string;
  description: string;
  cta: string;
}

export function EventCard({ title, date, location, description, cta }: EventCardProps) {
  return (
    <Card className="overflow-hidden border-transparent bg-white/95 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="h-44 bg-gradient-to-br from-amber-100 via-orange-100 to-orange-200" />
      <CardContent className="space-y-4 p-6">
        <CardHeader className="space-y-2 p-0">
          <CardTitle className="text-2xl">{title}</CardTitle>
          <p className="text-sm text-zinc-700">{date} · {location}</p>
        </CardHeader>
        <CardDescription>{description}</CardDescription>
        <Button variant="default">{cta}</Button>
      </CardContent>
    </Card>
  );
}
