import { BookOpen, Heart, Music2, Users } from "lucide-react";
import type { AboutHighlight } from "@/types/landing";

export const aboutHighlights: AboutHighlight[] = [
  {
    title: "Worship",
    description: "Moments of music, prayer, and presence that invite peace and praise.",
    icon: Music2,
  },
  {
    title: "Fellowship",
    description: "A welcoming atmosphere where new friendships grow in care and support.",
    icon: Users,
  },
  {
    title: "Learning",
    description: "Inspiring teaching and stories that help people live out faith with clarity.",
    icon: BookOpen,
  },
  {
    title: "Service",
    description: "Practical compassion through ministries that bless neighbors and build trust.",
    icon: Heart,
  },
];
