import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { galleryItems } from "@/config/services";
import { ImageGallery } from "@/components/common/ImageGallery";

export function ProjectGallery() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#DCE6DE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-4 py-1.5">
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
              Visual Showcase
            </span>
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
          </div>

          <h2 className="mt-4 font-heading text-[clamp(2rem,3.6vw,2.95rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
            Our Work. <span className="text-[#0D7565]">Our Commitment.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#71817A] sm:text-base">
            Explore visual references of invisible grills, sports nets, safety
            nets, and ceiling drying hanger setups.
          </p>

          {/* Subtle Demonstration Visuals Note */}
          <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-[11px] text-[#71817A]/90 sm:text-xs">
            <Info
              className="h-3.5 w-3.5 shrink-0 text-[#0D7565]"
              aria-hidden="true"
            />
            <span>
              Demonstration visuals shown for style reference; verified project
              photos will be added as published.
            </span>
          </p>
        </div>

        <div className="mt-8">
          <ImageGallery items={galleryItems} showFilters />
        </div>

        {/* Centered Full Gallery CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] pl-5 pr-2 py-1.5 font-heading text-xs font-bold text-[#073B35] transition-all duration-200 hover:border-[#073B35] hover:bg-[#073B35] hover:text-white sm:text-sm"
          >
            <span>View Full Gallery</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#073B35] text-[#A5E849] transition-colors duration-200 group-hover:bg-[#A5E849] group-hover:text-[#073B35]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
