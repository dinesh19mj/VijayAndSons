import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { ServicesCatalog } from "@/components/home/ServicesCatalog";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Applications } from "@/components/home/Applications";
import { InstallationProcess } from "@/components/home/InstallationProcess";
import { ProjectGallery } from "@/components/home/ProjectGallery";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";
import { MobileHomeView } from "@/components/home/MobileHomeView";

export const metadata: Metadata = {
  title: "Vijay and Sons | Modern Invisible Grills, Sports Nets & Safety Solutions",
  description:
    "Discover modern invisible grills, customized sports nets, residential safety nets, and ceiling cloth drying hanger systems installed with care by Vijay and Sons.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Dedicated Native-App-Style Mobile View (< 768px) */}
      <div className="md:hidden">
        <MobileHomeView />
      </div>

      {/* Desktop & Tablet View (>= 768px) — Completely Unchanged */}
      <div className="hidden md:block">
        <HeroSection />
        <FeaturedServices />
        <ServicesCatalog />
        <WhyChooseUs />
        <Applications />
        <InstallationProcess />
        <ProjectGallery />
        <Testimonials />
        <FinalCTA />
      </div>
    </>
  );
}
