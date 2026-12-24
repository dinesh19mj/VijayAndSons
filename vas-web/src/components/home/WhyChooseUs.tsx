"use client";

import { motion } from "framer-motion";
import { ArrowRight, Headset, Shield, ShieldCheck, Wrench } from "lucide-react";
import { useQuoteModal } from "@/hooks/useQuoteModal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality Materials",
    description:
      "Durable, thoughtfully selected protection systems designed for everyday residential and facility use.",
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    description:
      "Careful on-site measurement, neat anchoring, and reliable installation tailored to your space.",
  },
  {
    icon: Shield,
    title: "Complete Safety Solutions",
    description:
      "Comprehensive coverage for apartments, villas, schools, sports academies, and commercial spaces.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Friendly, transparent assistance from your first enquiry and site visit through installation.",
  },
];

export function WhyChooseUs() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative bg-[#F6F8F3] py-16 sm:py-20 lg:py-24 border-t border-[#DCE6DE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 shadow-2xs">
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
              Our Commitment
            </span>
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
          </div>

          <h2 className="mt-4 font-heading text-[clamp(2rem,3.6vw,2.95rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
            Why Choose <span className="text-[#0D7565]">Vijay and Sons?</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#71817A] sm:text-base">
            We focus on practical protection, quality materials, and dependable
            installation services built around modern spaces.
          </p>
        </div>

        {/* Unified Architectural 4-Column Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-11 overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-white shadow-[0_24px_60px_-26px_rgba(7,59,53,0.16)]"
        >
          <div className="grid grid-cols-1 divide-y divide-[#DCE6DE] md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className={`group relative flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-[#F6F8F3]/80 sm:p-8 ${
                  index < 2 ? "md:border-b md:border-[#DCE6DE] lg:border-b-0" : ""
                } ${index % 2 === 1 ? "md:border-l md:border-[#DCE6DE] lg:border-l-0" : ""}`}
              >
                <div>
                  {/* Icon Tile */}
                  <div className="flex items-center justify-between">
                    <span className="flex h-13 w-13 items-center justify-center rounded-[15px] bg-[#E4F0E9] text-[#0D7565] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#073B35] group-hover:text-[#A5E849]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span
                      className="h-2 w-2 rounded-full bg-[#DCE6DE] transition-colors duration-300 group-hover:bg-[#A5E849]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 font-heading text-lg font-extrabold text-[#073B35]">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#71817A]">
                    {description}
                  </p>
                </div>

                {/* Bottom Hover Accent Line */}
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#A5E849] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>

          {/* Integrated Dark-Forest Architectural Action Strip */}
          <div className="flex flex-col items-center justify-between gap-4 bg-[#073B35] px-6 py-4 text-center text-white sm:flex-row sm:px-8 sm:text-left">
            <p className="text-xs font-medium text-[#E4F0E9]/90 sm:text-sm">
              Planning an installation for your balcony, window, or sports
              facility?
            </p>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-[#A5E849] px-5 py-2 font-heading text-xs font-bold text-[#073B35] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#96DC37] sm:text-[13px] cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
