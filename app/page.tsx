import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { LightFamilySection } from "@/components/sections/LightFamilySection";
import { MinistriesSection } from "@/components/sections/MinistriesSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { VolunteerSection } from "@/components/sections/VolunteerSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <HeroSection />
        <AboutSection />
        <LightFamilySection />
        <MinistriesSection />
        <FeaturesSection />
        <EventsSection />
        <TestimonialsSection />
        <VolunteerSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
