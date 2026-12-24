import type { Metadata } from "next";
import { Info } from "lucide-react";
import { galleryItems } from "@/config/services";
import { ImageGallery } from "@/components/common/ImageGallery";
import { FinalCTA } from "@/components/home/FinalCTA";
import { MobileProjectsView } from "@/components/projects/MobileProjectsView";

export const metadata: Metadata = {
  title: "Projects & Installation Gallery",
  description:
    "Explore visual examples of invisible grills, sports nets, safety nets, and cloth drying hanger systems by Vijay and Sons.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Dedicated Native-App Mobile Gallery View (< 768px) */}
      <div className="md:hidden">
        <MobileProjectsView />
      </div>

      {/* Desktop & Tablet View (>= 768px) — Completely Unchanged */}
      <div className="hidden md:block">
        {/* Light Editorial Portfolio Header */}
        <section className="relative overflow-hidden bg-[#F6F8F3] pt-[92px] pb-8 text-[#243631] border-b border-[#DCE6DE] sm:pt-[112px] sm:pb-12">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(228,240,233,0.9),transparent_58%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(7, 59, 53, 0.04) 1px, transparent 1px)",
              backgroundSize: "24px 100%",
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-3.5 py-1 shadow-2xs">
                <span
                  className="h-1.5 w-3.5 rounded-full bg-[#A5E849]"
                  aria-hidden="true"
                />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0D7565]">
                  Portfolio &amp; Visual Reference
                </span>
                <span
                  className="h-1.5 w-3.5 rounded-full bg-[#A5E849]"
                  aria-hidden="true"
                />
              </div>

              <h1 className="mt-3.5 font-heading text-[clamp(1.9rem,4vw,3.15rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#073B35]">
                Our Work.{" "}
                <span className="text-[#0D7565]">Our Commitment.</span>
              </h1>

              <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#71817A] sm:text-base">
                Browse invisible grills, sports nets, balcony safety nets, and
                ceiling cloth drying hanger installations by category.
              </p>

              <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-[11px] text-[#71817A]/90 sm:text-xs">
                <Info
                  className="h-3.5 w-3.5 shrink-0 text-[#0D7565]"
                  aria-hidden="true"
                />
                <span>
                  Demonstration references shown for style; verified customer
                  project photos will be added as published.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Showcase */}
        <section className="bg-white py-8 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ImageGallery items={galleryItems} showFilters />
          </div>
        </section>

        <FinalCTA />
      </div>
    </>
  );
}
