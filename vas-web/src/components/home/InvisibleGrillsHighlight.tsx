"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";
import { useQuoteModal } from "@/hooks/useQuoteModal";

const features = [
  "Minimalistic architectural appearance",
  "Customized measurements for your balcony or window",
  "Modern residential applications",
  "Professional, neat installation",
  "Suitable for apartments and villas",
];

export function InvisibleGrillsHighlight() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden bg-[#E4F0E9]/55 py-16 sm:py-20 lg:py-24 border-y border-[#DCE6DE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Large Luxury Balcony Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="relative lg:col-span-6"
          >
            <div
              className="pointer-events-none absolute -left-3 -top-3 hidden h-24 w-24 rounded-tl-[26px] border-l-4 border-t-4 border-[#A5E849] sm:block"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-[#073B35] shadow-[var(--shadow-elevated)]">
              <Image
                src="/images/invisible-grills/close-up-grill.jpg"
                alt="Close-up architectural view of modern vertical stainless steel invisible grill cables anchored cleanly into a balcony track"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Subtle architectural inset badge */}
            <div className="mt-4 flex items-center gap-3 rounded-[14px] border border-[#DCE6DE] bg-white px-4 py-3 shadow-sm sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0">
              <span className="h-3 w-3 rounded-full bg-[#A5E849]" aria-hidden="true" />
              <p className="text-xs font-semibold text-[#073B35]">
                Low-visibility cables &bull; Clean perimeter tracks
              </p>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0D7565]">
              <span className="h-[2px] w-6 bg-[#A5E849]" aria-hidden="true" />
              Modern Balcony Protection
            </div>

            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-[1.12] text-[#073B35]">
              Open Views. Thoughtful Protection.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#243631]/85 sm:text-[17px]">
              Enhance your balcony and windows with modern invisible grill
              systems that provide a clean architectural appearance while adding
              an important layer of protection.
            </p>

            <ul className="mt-6 space-y-3">
              {features.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-[#243631] sm:text-[15px]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7565]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="/invisible-grills" size="lg">
                Discover Invisible Grills
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton
                type="button"
                variant="outline-dark"
                size="lg"
                onClick={() => openQuoteModal("Invisible Grills")}
              >
                Request Installation Quote
              </SecondaryButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
