import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MetricsStrip } from "@/components/MetricsStrip";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { EquipmentSection } from "@/components/EquipmentSection";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { GeographySection } from "@/components/GeographySection";
import { StandardsSection } from "@/components/StandardsSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/types";

interface HomePageProps {
  locale: Locale;
}

export function HomePage({ locale }: HomePageProps) {
  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} dict={dict} />
      <main id="main-content" className="flex-1">
        <Hero dict={dict} />
        <MetricsStrip dict={dict} />
        <ServicesSection dict={dict} />
        <AboutSection dict={dict} />
        <EquipmentSection dict={dict} />
        <EmergencyBanner dict={dict} />
        <GeographySection dict={dict} />
        <StandardsSection dict={dict} />
        <ProjectsShowcase dict={dict} />
        <ContactSection locale={locale} dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  );
}
