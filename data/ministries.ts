import {
  Compass,
  Film,
  HeartHandshake,
  Link,
  Music2,
  Sparkles,
  Target,
  Wand,
  Users,
} from "lucide-react";
import type { Ministry } from "@/types/landing";

export const ministries: Ministry[] = [
  {
    title: "Production Ministry",
    description: "Create inspiring gatherings through sound, lighting, and technical excellence.",
    icon: Film,
    accent: "from-amber-400 via-orange-300 to-orange-500",
  },
  {
    title: "Music Ministry",
    description: "Lead worship with voice and instruments, shaping moments of praise and presence.",
    icon: Music2,
    accent: "from-rose-300 via-pink-300 to-fuchsia-500",
  },
  {
    title: "Dance Ministry",
    description: "Move with beauty and spirit to convey hope, healing, and celebration.",
    icon: Wand,
    accent: "from-violet-300 via-indigo-300 to-sky-500",
  },
  {
    title: "Warmth Ministry",
    description: "Welcome every guest with hospitality, meals, and care that feel like home.",
    icon: HeartHandshake,
    accent: "from-amber-200 via-amber-300 to-orange-400",
  },
  {
    title: "Youth Ministry",
    description: "Equip young leaders with identity, purpose, and joyful community rhythms.",
    icon: Users,
    accent: "from-cyan-300 via-sky-300 to-blue-500",
  },
  {
    title: "Intercessory Ministry",
    description: "Pray with others for healing, vision, and breakthrough across the family.",
    icon: Target,
    accent: "from-lime-300 via-emerald-300 to-emerald-500",
  },
  {
    title: "Creatives Ministry",
    description: "Design art, media, and storytelling that reflects hope and beauty.",
    icon: Sparkles,
    accent: "from-pink-200 via-rose-300 to-red-400",
  },
  {
    title: "Social Media Ministry",
    description: "Share the story of The Feast and invite new friends into the community.",
    icon: Compass,
    accent: "from-slate-300 via-slate-400 to-slate-500",
  },
];
