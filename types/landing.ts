import type { LucideIcon } from "lucide-react";

export interface Statistic {
  label: string;
  value: string;
  detail: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Ministry {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export interface EventItem {
  title: string;
  date: string;
  location: string;
  description: string;
  cta: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  initials: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface OrganizationOverview {
  mission: string;
  vision: string;
  values: string[];
  story: string;
}
