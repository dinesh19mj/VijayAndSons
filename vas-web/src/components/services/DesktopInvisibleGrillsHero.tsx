"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import { cn } from "@/lib/utils";

const heroPhotos = [
  {
    src: "/images/hero/balcony-invisible-grill.jpg",
    label: "Balcony View",
    alt: "Modern high-rise apartment balcony with sleek vertical invisible grill cables preserving an open view",
  },
  {
    src: "/images/invisible-grills/window-grill.jpg",
    label: "Window Fit",
    alt: "Modern apartment living room window fitted with vertical invisible grill wires",
  },
  {
    src: "/images/invisible-grills/close-up-grill.jpg",
    label: "Track Detail",
    alt: "Close-up architectural detail of stainless steel invisible grill cables anchored in a track",
  },
];

const quickHighlights = [
  "Unobstructed Views",
  "Custom Measured",
  "Clean Track Finish",
];

interface DesktopInvisibleGrillsHeroProps {
  whatsappMessage: string;
}

export function DesktopInvisibleGrillsHero({
  whatsappMessage,
}: DesktopInvisibleGrillsHeroProps) {
  const { openQuoteModal } = useQuoteModal();
  const [activeIdx, setActiveIdx] = useState(0);
  const activePhoto = heroPhotos[activeIdx];

  return (
    <section className="relative overflow-hidden bg-[#F6F8F3] pt-[112px] pb-16 text-[#243631] border-b border-[#DCE6DE] lg:pt-[126px] lg:pb-20">
      {/* Light Architectural Atmospheric Wash */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(228,240,233,0.95),transparent_58%),radial-gradient(ellipse_at_12%_88%,rgba(165,232,73,0.12),transparent_45%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(7, 59, 53, 0.04) 1px, transparent 1px)",
          backgroundSize: "24px 100%",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-3.5 py-1.5 shadow-2xs">
              <span className="h-1.5 w-3.5 rounded-full bg-[#A5E849]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0D7565]">
                Core Architectural Specialty
              </span>
            </div>

            <h1 className="mt-5 font-heading text-[clamp(2.25rem,4vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#073B35]">
              Modern Invisible Grills for{" "}
              <span className="text-[#0D7565]">Open, Protected Spaces.</span>
            </h1>

            <p className="mt-4 text-[15px] leading-relaxed text-[#243631]/80 sm:text-[16.5px]">
              Enhance your balconies, windows, and open residential spaces with
              sleek, low-visibility invisible grill systems tailored to your
              architecture without blocking daylight or views.
            </p>

            {/* Quick Architectural Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {quickHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6DE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#073B35]"
                >
                  <Check
                    className="h-3.5 w-3.5 text-[#0D7565]"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
            </div>

            {/* Dual CTA Cluster */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openQuoteModal("Invisible Grills")}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-[13px] bg-[#A5E849] px-6 py-3 font-heading text-sm font-bold text-[#073B35] shadow-[0_12px_28px_-10px_rgba(7,59,53,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#96DC37] cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[13px] border border-[#DCE6DE] bg-white px-6 py-3 font-heading text-sm font-bold text-[#073B35] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D7565] hover:bg-[#E4F0E9]/50"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#0D7565]"
                  aria-hidden="true"
                />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </motion.div>

          {/* Right Interactive 3-Photo Architectural Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative lg:col-span-7"
          >
            <div
              className="pointer-events-none absolute -right-3 -top-3 h-32 w-32 rounded-tr-[32px] border-r-[3px] border-t-[3px] border-[#A5E849]"
              aria-hidden="true"
            />

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border-4 border-white bg-[#E4F0E9] shadow-[0_28px_65px_-22px_rgba(7,59,53,0.24)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.src}
                  initial={{ opacity: 0.3, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    priority
                    sizes="58vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating Interactive Thumbnail Switcher */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-[16px] border border-white/40 bg-white/88 p-1.5 shadow-xl backdrop-blur-md">
                {heroPhotos.map((photo, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={cn(
                        "flex items-center gap-2 rounded-[11px] p-1 pr-2.5 transition-all cursor-pointer",
                        isActive
                          ? "bg-[#073B35] text-white shadow-xs"
                          : "text-[#073B35] hover:bg-[#E4F0E9]/80"
                      )}
                    >
                      <span className="relative h-9 w-11 overflow-hidden rounded-[8px]">
                        <Image
                          src={photo.src}
                          alt={photo.label}
                          fill
                          sizes="50px"
                          className="object-cover"
                        />
                      </span>
                      <span className="font-heading text-xs font-bold">
                        {photo.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
