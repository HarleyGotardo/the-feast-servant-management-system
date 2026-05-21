import { Navbar, type NavbarUser } from "@/components/layout/Navbar";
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
import { getAuthUser } from "@/utils/supabase/auth";
import { createServiceRoleClient } from "@/utils/supabase/server";

async function getNavbarUser(): Promise<NavbarUser | null> {
  const authUser = await getAuthUser();
  if (!authUser) return null;

  const admin = createServiceRoleClient();
  const { data: profile } = await admin
    .from("users")
    .select("id, first_name, last_name, email_address")
    .eq("id", authUser.id)
    .maybeSingle();

  return {
    id: authUser.id,
    email: authUser.email ?? profile?.email_address,
    first_name: profile?.first_name,
    last_name: profile?.last_name,
  };
}

export default async function Home() {
  const user = await getNavbarUser();

  return (
    <>
      <Navbar user={user} />
      <main className="overflow-hidden">
        <HeroSection isAuthenticated={!!user} />
        <AboutSection />
        <LightFamilySection />
        <MinistriesSection />
        <FeaturesSection />
        <EventsSection />
        <TestimonialsSection />
        <VolunteerSection isAuthenticated={!!user} />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
