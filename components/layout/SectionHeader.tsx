import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <Badge className="bg-amber-100 text-amber-700">
        {eyebrow}
      </Badge>
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          {title}
        </h2>
        <p className="text-base leading-7 text-zinc-700">{description}</p>
      </div>
    </div>
  );
}
