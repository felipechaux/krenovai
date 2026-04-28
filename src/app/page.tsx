"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import BundleSection from "@/components/sections/BundleSection";
import PricingSection from "@/components/sections/PricingSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#050a14]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-500 focus:text-[#050a14] focus:font-bold"
          style={{ fontFamily: "'Exo 2', sans-serif" }}
        >
          Ir al contenido principal / Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <ServicesSection />
          <BundleSection />
          <PricingSection />
          <PortfolioSection />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
