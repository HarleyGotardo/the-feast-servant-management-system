import {
  Compass,
  HeartHandshake,
  Leaf,
  Sparkles,
  Users,
} from "lucide-react";
import type { Feature } from "@/types/landing";

export const features: Feature[] = [
  {
    title: "Find Community",
    description: "Connect with a family of people who celebrate faith, friendship, and hope together.",
    icon: Users,
  },
  {
    title: "Grow Spiritually",
    description: "Experience worship, teaching, and prayer designed to deepen your relationship with Jesus.",
    icon: Leaf,
  },
  {
    title: "Discover Purpose",
    description: "Explore meaningful ways to serve, lead, and bless your city as part of the family.",
    icon: Compass,
  },
  {
    title: "Develop Talents",
    description: "Use your creativity, gifts, and passions across worship, production, outreach, and hospitality.",
    icon: Sparkles,
  },
  {
    title: "Serve Others",
    description: "Bless neighbors with curiosity, kindness, and action through hands-on ministry work.",
    icon: HeartHandshake,
  },
];
