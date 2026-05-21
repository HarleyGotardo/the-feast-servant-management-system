import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
  initials: string;
}

export function TestimonialCard({ name, role, quote, initials }: TestimonialCardProps) {
  return (
    <Card className="overflow-hidden border-transparent bg-white/95 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <CardContent className="space-y-6 p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-lg">{name}</CardTitle>
            <p className="text-sm text-zinc-700">{role}</p>
          </div>
        </div>
        <CardDescription className="text-base text-zinc-700">“{quote}”</CardDescription>
      </CardContent>
    </Card>
  );
}
