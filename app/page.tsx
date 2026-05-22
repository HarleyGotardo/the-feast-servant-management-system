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
import { getSessionProfile } from "@/utils/auth/profile";
import { homePathForRole, isShepherd } from "@/lib/auth/roles";

async function getNavbarUser(): Promise<NavbarUser | null> {
  const { authUser, profile } = await getSessionProfile();
  if (!authUser || !profile) return null;

  return {
    id: authUser.id,
    email: authUser.email ?? profile.email_address,
    first_name: profile.first_name,
    last_name: profile.last_name,
    role: profile.role,
    homePath: homePathForRole(profile.role),
    isShepherd: isShepherd(profile.role),
  };
}

export default async function Home() {
  const user = await getNavbarUser();
  const dashboardHref = user?.homePath ?? "/authenticated/my-application";

  return (
    <>
      <Navbar user={user} />
      <main className="overflow-hidden">
        <HeroSection isAuthenticated={!!user} dashboardHref={dashboardHref} />
        <AboutSection />
        <LightFamilySection />
        <MinistriesSection />
        <FeaturesSection />
        <EventsSection />
        <TestimonialsSection />
        <VolunteerSection isAuthenticated={!!user} dashboardHref={dashboardHref} />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
