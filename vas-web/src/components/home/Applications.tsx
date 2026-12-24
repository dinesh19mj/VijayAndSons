"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building,
  Building2,
  GraduationCap,
  Home,
  LayoutGrid,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SpaceShowcaseItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  icon: LucideIcon;
  recommended: string[];
}

const spaceItems: SpaceShowcaseItem[] = [
  {
    id: "apartments",
    title: "Apartments & Residential Buildings",
    shortTitle: "Apartments",
    description:
      "Invisible grills, balcony safety nets, and ceiling cloth drying hangers tailored for high-rise living without altering facade aesthetics.",
    image: "/images/hero/balcony-invisible-grill.jpg",
    icon: Building2,
    recommended: ["Invisible Grills", "Safety Nets", "Cloth Drying Hangers"],
  },
  {
    id: "balconies",
    title: "Balconies & Windows",
    shortTitle: "Balconies & Windows",
    description:
      "Clean, low-visibility protection that preserves natural daylight, cross-ventilation, and open city or garden views across every room.",
    image: "/images/invisible-grills/window-grill.jpg",
    icon: LayoutGrid,
    recommended: ["Invisible Grills", "Window Safety Nets"],
  },
  {
    id: "sports-academies",
    title: "Sports Academies",
    shortTitle: "Sports Academies",
    description:
      "Full-height perimeter enclosures, cricket practice lanes, and multi-sport netting configured for active coaching venues and turf arenas.",
    image: "/images/sports-nets/sports-facility-hero.jpg",
    icon: Trophy,
    recommended: ["Cricket Nets", "Turf Perimeter Nets", "Court Dividers"],
  },
  {
    id: "schools",
    title: "Schools & Educational Institutions",
    shortTitle: "Schools & Campuses",
    description:
      "Playground boundary nets, indoor court dividers, and corridor safety installations designed for student spaces.",
    image: "/images/sports-nets/badminton-cricket.jpg",
    icon: GraduationCap,
    recommended: ["Playground Nets", "Badminton Nets", "Safety Nets"],
  },
  {
    id: "commercial",
    title: "Commercial Buildings",
    shortTitle: "Commercial Spaces",
    description:
      "Discreet architectural protection for office terraces, open ventilation ducts, utility shafts, and rooftop recreational zones.",
    image: "/images/invisible-grills/close-up-grill.jpg",
    icon: Building,
    recommended: ["Invisible Grills", "Duct Safety Nets"],
  },
  {
    id: "villas",
    title: "Villas & Independent Houses",
    shortTitle: "Villas & Homes",
    description:
      "Customized terrace grills, open sit-out safety nets, and organized utility drying systems crafted around independent architecture.",
    image: "/images/applications/villa-terrace.jpg",
    icon: Home,
    recommended: ["Terrace Invisible Grills", "Safety Nets", "Drying Hangers"],
  },
];

export function Applications() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeSpace = spaceItems[activeIdx];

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
              Where We Install
            </span>
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
          </div>

          <h2 className="mt-4 font-heading text-[clamp(2rem,3.6vw,2.95rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
            Solutions for <span className="text-[#0D7565]">Every Space</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#71817A] sm:text-base">
            Tailored protection installations across residential buildings,
            educational campuses, sports venues, and commercial properties.
          </p>
        </div>

        {/* Mobile Quick-Select Pills */}
        <div
          role="tablist"
          aria-label="Select installation space"
          className="mt-8 flex flex-nowrap gap-2 overflow-x-auto pb-2 lg:hidden"
        >
          {spaceItems.map((space, idx) => {
            const isActive = idx === activeIdx;
            const Icon = space.icon;
            return (
              <button
                key={space.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-heading text-xs font-semibold transition-all cursor-pointer",
                  isActive
                    ? "border-[#073B35] bg-[#073B35] text-[#A5E849]"
                    : "border-[#DCE6DE] bg-[#F6F8F3] text-[#073B35]"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{space.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Architectural Stage */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:mt-11 lg:grid-cols-12 lg:gap-8">
          {/* Left Interactive Space Selector List (Desktop) */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:gap-2.5">
            {spaceItems.map((space, idx) => {
              const isActive = idx === activeIdx;
              const Icon = space.icon;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={cn(
                    "group flex w-full items-center justify-between gap-4 rounded-[16px] border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer",
                    isActive
                      ? "border-[#073B35] bg-[#073B35] text-white shadow-[0_14px_30px_-14px_rgba(7,59,53,0.45)]"
                      : "border-[#DCE6DE] bg-[#F6F8F3]/65 text-[#073B35] hover:border-[#0D7565]/40 hover:bg-[#F6F8F3]"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] transition-colors duration-200",
                        isActive
                          ? "bg-[#A5E849] text-[#073B35]"
                          : "bg-white text-[#0D7565] group-hover:bg-[#E4F0E9]"
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "truncate font-heading text-[15px] font-bold",
                          isActive ? "text-white" : "text-[#073B35]"
                        )}
                      >
                        {space.title}
                      </p>
                      <p
                        className={cn(
                          "mt-0.5 truncate text-xs",
                          isActive ? "text-[#E4F0E9]/75" : "text-[#71817A]"
                        )}
                      >
                        {space.recommended.join(" • ")}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-200",
                      isActive
                        ? "translate-x-0.5 text-[#A5E849]"
                        : "text-[#71817A]/60 group-hover:translate-x-0.5 group-hover:text-[#0D7565]"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Large Architectural Preview Stage */}
          <div className="lg:col-span-7">
            <div className="relative h-[400px] w-full overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-[#073B35] shadow-[0_26px_60px_-24px_rgba(7,59,53,0.28)] sm:h-[440px] lg:h-full lg:min-h-[480px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpace.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeSpace.image}
                    alt={activeSpace.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle Natural Bottom Gradient for Readable Plain Text */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />

              {/* Plain Clean Wording Directly on the Image */}
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
                <h3 className="font-heading text-xl font-extrabold text-white drop-shadow-sm sm:text-2xl">
                  {activeSpace.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-white/90 drop-shadow-xs sm:text-sm">
                  {activeSpace.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
