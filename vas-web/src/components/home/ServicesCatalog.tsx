"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Grid2x2,
  MessageCircle,
  Phone,
  Shield,
  Shirt,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { businessConfig, getPhoneHref, getWhatsAppUrl } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import type { ServiceOptionValue } from "@/types";

interface CatalogItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

interface CatalogGroup {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  href: string;
  serviceOption: ServiceOptionValue;
  icon: LucideIcon;
  items: CatalogItem[];
}

const catalogGroups: CatalogGroup[] = [
  {
    id: "catalog-invisible-grills",
    eyebrow: "Invisible Grills",
    headline: "Modern, Transparent Grill Solutions",
    description:
      "Sleek, low-visibility grill systems designed to protect your space without blocking daylight or open views.",
    ctaLabel: "Explore Invisible Grills",
    href: "/invisible-grills",
    serviceOption: "Invisible Grills",
    icon: Grid2x2,
    items: [
      {
        title: "Balcony Invisible Grills",
        description:
          "Add protection to high-rise and apartment balconies while keeping the view open, bright, and visually clean.",
        image: "/images/hero/balcony-invisible-grill.jpg",
        alt: "Apartment balcony fitted with vertical invisible grills",
      },
      {
        title: "Window Invisible Grills",
        description:
          "Protect living room and bedroom windows with a discreet modern grill that preserves natural light.",
        image: "/images/invisible-grills/window-grill.jpg",
        alt: "Modern living room window with sleek invisible grill cables",
      },
      {
        title: "Staircase Invisible Grills",
        description:
          "Improve interior and duplex staircase safety with a clean, low-visibility vertical cable layout.",
        image: "/images/invisible-grills/close-up-grill.jpg",
        alt: "Close-up of stainless steel invisible grill cables and track",
      },
      {
        title: "Open Area Invisible Grills",
        description:
          "Protect terraces, corridors, and open sit-outs without creating a heavy visual barrier.",
        image: "/images/applications/villa-terrace.jpg",
        alt: "Luxury villa terrace with discreet invisible grill protection",
      },
      {
        title: "Customized Invisible Grills",
        description:
          "Get a tailored grill layout measured around your exact balcony geometry and protection needs.",
        image: "/images/invisible-grills/close-up-grill.jpg",
        alt: "Customized invisible grill track and cable installation",
      },
    ],
  },
  {
    id: "catalog-sports-nets",
    eyebrow: "Sports Nets",
    headline: "Built for Every Game & Facility",
    description:
      "Customized indoor and outdoor sports netting for academies, schools, turfs, and community courts.",
    ctaLabel: "Explore Sports Nets",
    href: "/sports-nets",
    serviceOption: "Sports Nets",
    icon: Trophy,
    items: [
      {
        title: "Cricket Practice Nets",
        description:
          "Enclosed batting and bowling practice lanes configured for academies, schools, and turf grounds.",
        image: "/images/sports-nets/sports-facility-hero.jpg",
        alt: "Outdoor cricket practice turf with tall protective netting",
      },
      {
        title: "Badminton Court Nets",
        description:
          "Clean boundary and divider netting for indoor and outdoor badminton courts and sports halls.",
        image: "/images/sports-nets/badminton-cricket.jpg",
        alt: "Indoor badminton court with neatly tensioned perimeter nets",
      },
      {
        title: "Football Ground Nets",
        description:
          "High-span ball-stop and perimeter netting around box football turfs and outdoor fields.",
        image: "/images/sports-nets/sports-facility-hero.jpg",
        alt: "Multi-sport turf arena enclosed by perimeter netting",
      },
      {
        title: "Volleyball Court Nets",
        description:
          "Surrounding protective netting and court separation tailored for indoor and outdoor venues.",
        image: "/images/sports-nets/badminton-cricket.jpg",
        alt: "Sports court perimeter and divider netting",
      },
      {
        title: "Multi-Sport Facility Nets",
        description:
          "Full-boundary and overhead coverage designed for multi-use sports arenas and institutions.",
        image: "/images/sports-nets/sports-facility-hero.jpg",
        alt: "Multi-sport academy facility with full perimeter netting",
      },
      {
        title: "Playground Protective Nets",
        description:
          "Practical boundary barriers around school playgrounds and residential community play zones.",
        image: "/images/sports-nets/badminton-cricket.jpg",
        alt: "Protective sports court netting for schools and playgrounds",
      },
    ],
  },
  {
    id: "catalog-safety-nets",
    eyebrow: "Safety Nets",
    headline: "Balcony & All Types of Safety Nets",
    description:
      "Practical, neatly fitted safety netting for balconies, windows, ducts, and everyday residential spaces.",
    ctaLabel: "Explore Safety Nets",
    href: "/safety-nets",
    serviceOption: "Safety Nets",
    icon: Shield,
    items: [
      {
        title: "Balcony Safety Nets",
        description:
          "Full-height balcony netting fitted cleanly from parapet to ceiling for everyday family peace of mind.",
        image: "/images/safety-nets/balcony-safety-net.jpg",
        alt: "Residential apartment balcony with taut safety net",
      },
      {
        title: "Children Safety Nets",
        description:
          "Add an extra protective layer around elevated balconies, windows, and open corridors at home.",
        image: "/images/safety-nets/balcony-safety-net.jpg",
        alt: "Child-friendly balcony protected with neatly fitted safety net",
      },
      {
        title: "Pet Safety Nets",
        description:
          "Create a safer balcony and open space for cats and pets with neatly tensioned residential netting.",
        image: "/images/invisible-grills/window-grill.jpg",
        alt: "Bright residential window and balcony safety protection",
      },
      {
        title: "Bird Protection Nets",
        description:
          "Help keep balconies, utility ledges, and open spaces clean while maintaining natural airflow.",
        image: "/images/safety-nets/balcony-safety-net.jpg",
        alt: "Clean balcony safety and bird protection net",
      },
      {
        title: "Duct Area Safety Nets",
        description:
          "Cover open building ventilation ducts and service shafts cleanly for apartments and complexes.",
        image: "/images/applications/villa-terrace.jpg",
        alt: "Residential building open area and duct safety coverage",
      },
      {
        title: "Open Terrace Safety Nets",
        description:
          "Customized perimeter and overhead safety coverage for residential terraces and commercial spaces.",
        image: "/images/applications/villa-terrace.jpg",
        alt: "Open terrace protection for villas and apartments",
      },
    ],
  },
  {
    id: "catalog-cloth-drying",
    eyebrow: "Cloth Drying Hangers",
    headline: "Space-Saving Cloth Drying Systems",
    description:
      "Ceiling, balcony, and wall-mounted drying systems built to keep everyday laundry neat and organized.",
    ctaLabel: "Explore Drying Systems",
    href: "/cloth-drying-hangers",
    serviceOption: "Cloth Drying Hangers",
    icon: Shirt,
    items: [
      {
        title: "Ceiling Cloth Hangers",
        description:
          "Use overhead ceiling space efficiently for daily laundry without taking up valuable balcony floor space.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
        alt: "Ceiling-mounted pulley cloth drying hanger in modern balcony",
      },
      {
        title: "Balcony Cloth Hangers",
        description:
          "Keep residential balconies tidy and usable with a sleek, retractable overhead drying system.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
        alt: "Organized apartment balcony with ceiling drying hanger",
      },
      {
        title: "Pull & Dry Cloth Hangers",
        description:
          "Individual pull-down drying rods provide convenient access while lifting neatly overhead when not in use.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
        alt: "Pulley-operated cloth drying rods mounted cleanly to ceiling",
      },
      {
        title: "Wall-Mounted Cloth Hangers",
        description:
          "A compact, foldable drying option ideal for narrow utility balconies and modern apartment walls.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
        alt: "Compact apartment utility balcony drying setup",
      },
      {
        title: "Customized Cloth Hangers",
        description:
          "Rod lengths and mounting configurations tailored to your specific ceiling height and balcony layout.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
        alt: "Custom-sized cloth drying hanger installation",
      },
    ],
  },
];

export function ServicesCatalog() {
  const { openQuoteModal } = useQuoteModal();
  const hasPhone = Boolean(businessConfig.contact.phone);

  return (
    <section
      id="our-services"
      className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#DCE6DE]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Stylish Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-4 py-1.5">
            <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
              Complete Service Range
            </span>
            <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-heading text-[clamp(2.05rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
            Our{" "}
            <span className="relative inline-block text-[#0D7565]">
              Services
              <svg
                className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                viewBox="0 0 180 10"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7.5C45 2.5 135 2.5 178 7.5"
                  stroke="#A5E849"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#71817A] sm:text-base">
            Complete protection solutions for homes, apartments, sports
            facilities, and commercial spaces.
          </p>
        </div>

        {/* Sleek Unified Segmented Category Dock */}
        <div className="mt-8 flex justify-center">
          <nav
            aria-label="Jump to service category"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-[16px] border border-[#DCE6DE] bg-[#F6F8F3] p-1.5 shadow-[0_8px_24px_-14px_rgba(7,59,53,0.16)]"
          >
            {catalogGroups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-[11px] bg-white px-3.5 py-2 font-heading text-xs font-semibold text-[#073B35] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#073B35] hover:text-white sm:px-4 sm:text-[13px]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[#E4F0E9] text-[#0D7565] transition-colors duration-200 group-hover:bg-[#A5E849] group-hover:text-[#073B35]">
                    <GroupIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{group.eyebrow}</span>
                  <span className="rounded-md bg-[#F6F8F3] px-1.5 py-0.5 text-[10px] font-bold text-[#71817A] transition-colors duration-200 group-hover:bg-white/15 group-hover:text-[#A5E849]">
                    {group.items.length}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Service Category Sections (Ordered by Business Priority) */}
        <div className="mt-12 space-y-14 lg:space-y-16">
          {catalogGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div
                key={group.id}
                id={group.id}
                className="scroll-mt-24 space-y-6"
              >
                {/* Sleek Dark Forest Architectural Ribbon Header */}
                <div className="relative overflow-hidden rounded-[18px] bg-[#073B35] px-5 py-4 text-white shadow-[0_14px_34px_-16px_rgba(7,59,53,0.45)] sm:px-7 sm:py-5">
                  <div
                    className="pointer-events-none absolute inset-0 arch-vertical-lines opacity-25"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#0D7565]/45 blur-2xl"
                    aria-hidden="true"
                  />

                  <div className="relative flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#A5E849] text-[#073B35] shadow-xs">
                        <GroupIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#A5E849]">
                          {group.eyebrow}
                        </span>
                        <h3 className="mt-0.5 font-heading text-lg font-extrabold leading-snug text-white sm:text-[22px]">
                          {group.headline}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-5">
                      <p className="max-w-sm border-white/15 text-xs leading-relaxed text-[#E4F0E9]/80 lg:border-l lg:pl-5">
                        {group.description}
                      </p>
                      <Link
                        href={group.href}
                        className="group inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-heading text-xs font-bold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#A5E849] hover:bg-[#A5E849] hover:text-[#073B35]"
                      >
                        <span>{group.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Full-Width 4-Column Compact Sub-Service Card Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {group.items.map((item, itemIdx) => (
                    <motion.article
                      key={item.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.35,
                        delay: (itemIdx % 4) * 0.05,
                      }}
                      className="group flex flex-col overflow-hidden rounded-[18px] border border-[#DCE6DE] bg-[#F6F8F3]/50 shadow-[var(--shadow-card)] transition-all duration-250 hover:-translate-y-1 hover:border-[#0D7565]/40 hover:bg-white hover:shadow-[var(--shadow-elevated)]"
                    >
                      {/* Card Image */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E4F0E9]">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 24vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col items-center p-5 text-center">
                        <h4 className="font-heading text-[16px] font-bold text-[#073B35]">
                          {item.title}
                        </h4>
                        <p className="mt-2 flex-1 text-xs leading-relaxed text-[#71817A] sm:text-[13px]">
                          {item.description}
                        </p>

                        {/* Card Action Row */}
                        <div className="mt-5 flex w-full items-center gap-2">
                          {hasPhone ? (
                            <a
                              href={getPhoneHref()}
                              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#073B35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#0D7565]"
                            >
                              <Phone
                                className="h-3.5 w-3.5 text-[#A5E849]"
                                aria-hidden="true"
                              />
                              <span>Call Now</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                openQuoteModal(group.serviceOption)
                              }
                              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#073B35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#0D7565] cursor-pointer"
                            >
                              <Phone
                                className="h-3.5 w-3.5 text-[#A5E849]"
                                aria-hidden="true"
                              />
                              <span>Enquire Now</span>
                            </button>
                          )}

                          <a
                            href={getWhatsAppUrl(
                              `Hello Vijay and Sons, I am interested in ${item.title}. Please share more details.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Enquire about ${item.title} on WhatsApp`}
                            className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] border border-[#DCE6DE] bg-white text-[#0D7565] transition-colors hover:border-[#0D7565] hover:bg-[#E4F0E9]"
                          >
                            <MessageCircle
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
