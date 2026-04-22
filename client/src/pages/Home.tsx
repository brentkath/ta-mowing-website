/*
 * TA Mowing & Lawncare Services — "Clean Cut" Modern Athletic Branding
 * Design: Dark backgrounds, electric green accents, diagonal transitions,
 * Oswald display font, DM Sans body, athletic/sports-branding energy.
 * Sections: Hero, Services, About, Gallery, Estimates, Contact, Footer
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import EstimateSection from "@/components/EstimateSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <EstimateSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
