"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Eye,
  Home,
  LayoutGrid,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import {
  getServiceBySlug,
  installationSteps,
  servicesData,
} from "@/config/services";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import { cn } from "@/lib/utils";
import type { ServiceOptionValue, ServiceSlug } from "@/types";

interface MobileServiceConfig {
  serviceOption: ServiceOptionValue;
  shortSubtitle: string;
  summaryText: string;
  photos: { src: string; label: string; alt: string }[];
  highlights: { icon: LucideIcon; title: string; desc: string }[];
  checklistTitle: string;
  checklist: string[];
  ctaHeadline: string;
}

const serviceConfigs: Record<ServiceSlug, MobileServiceConfig> = {
  "invisible-grills": {
    serviceOption: "Invisible Grills",
    shortSubtitle: "Modern Balcony & Window Protection",
    summaryText:
      "Sleek, low-visibility tensioned cable grills tailored to your balconies and windows—preserving daylight and unobstructed views.",
    photos: [
      {
        src: "/images/hero/balcony-invisible-grill.jpg",
        label: "Balcony View",
        alt: "Modern apartment balcony with vertical invisible grills",
      },
      {
        src: "/images/invisible-grills/window-grill.jpg",
        label: "Window Fit",
        alt: "Living room window fitted with sleek invisible grill cables",
      },
      {
        src: "/images/invisible-grills/close-up-grill.jpg",
        label: "Track Detail",
        alt: "Close-up of stainless steel invisible grill cables in a clean track",
      },
    ],
    highlights: [
      { icon: Eye, title: "Open Views", desc: "Slim cables preserve natural light." },
      { icon: Sparkles, title: "Modern Look", desc: "Matches contemporary facades." },
      { icon: ShieldCheck, title: "Family Safety", desc: "Practical everyday protection." },
      { icon: SlidersHorizontal, title: "Custom Fit", desc: "Measured to your exact space." },
    ],
    checklistTitle: "Tailored to Your Architecture",
    checklist: [
      "Vertical or horizontal cable alignment",
      "Custom perimeter sizing for balconies & windows",
      "Neat anodized perimeter track finishing",
    ],
    ctaHeadline: "Need Invisible Grills for Your Balcony or Windows?",
  },
  "sports-nets": {
    serviceOption: "Sports Nets",
    shortSubtitle: "Custom Courts, Turfs & Practice Lanes",
    summaryText:
      "Customized indoor and outdoor sports netting for cricket practice lanes, badminton halls, football turfs, schools, and academies.",
    photos: [
      {
        src: "/images/sports-nets/sports-facility-hero.jpg",
        label: "Turf Perimeter",
        alt: "Outdoor multi-sport turf enclosed by tall protective sports netting",
      },
      {
        src: "/images/sports-nets/badminton-cricket.jpg",
        label: "Indoor Court",
        alt: "Indoor badminton and multi-sport training court with perimeter netting",
      },
    ],
    highlights: [
      { icon: Trophy, title: "Multi-Sport", desc: "Cricket, badminton, football & more." },
      { icon: SlidersHorizontal, title: "Custom Spans", desc: "Measured for your court dimensions." },
      { icon: Building2, title: "Indoor & Outdoor", desc: "Turfs, schools & indoor halls." },
      { icon: Wrench, title: "Clean Rigging", desc: "Neatly tensioned on-site setup." },
    ],
    checklistTitle: "Sports Applications We Cover",
    checklist: [
      "Cricket practice lanes & box turf perimeter enclosures",
      "Badminton, volleyball & multi-sport court dividers",
      "School playground & institutional boundary netting",
    ],
    ctaHeadline: "Planning Sports Netting for a Turf, School, or Academy?",
  },
  "safety-nets": {
    serviceOption: "Safety Nets",
    shortSubtitle: "Everyday Residential & Open-Space Safety",
    summaryText:
      "Dependable, neatly fitted safety nets for apartment balconies, windows, open terraces, and ducts—supporting safer spaces for families and pets.",
    photos: [
      {
        src: "/images/safety-nets/balcony-safety-net.jpg",
        label: "Balcony Net",
        alt: "Modern apartment balcony fitted with a clean taut safety net",
      },
      {
        src: "/images/invisible-grills/window-grill.jpg",
        label: "Window Area",
        alt: "Bright residential window with clean protection",
      },
      {
        src: "/images/applications/villa-terrace.jpg",
        label: "Open Terrace",
        alt: "Villa terrace and open residential elevation",
      },
    ],
    highlights: [
      { icon: ShieldCheck, title: "Family Safety", desc: "Peace of mind for elevated balconies." },
      { icon: Home, title: "Pet Friendly", desc: "Safer open balconies for pets." },
      { icon: Sparkles, title: "Neat Tension", desc: "Clean anchoring without visual clutter." },
      { icon: Building2, title: "All Open Spaces", desc: "Balconies, windows, ducts & terraces." },
    ],
    checklistTitle: "Where Safety Nets Fit Best",
    checklist: [
      "Apartment balconies & elevated residential windows",
      "Children & pet protection around open ledges",
      "Building ventilation ducts, corridors & open terraces",
    ],
    ctaHeadline: "Need Safety Nets Installed for Your Home or Building?",
  },
  "cloth-drying-hangers": {
    serviceOption: "Cloth Drying Hangers",
    shortSubtitle: "Space-Saving Ceiling Drying Systems",
    summaryText:
      "Free up balcony floor space with smooth, ceiling-mounted pulley cloth drying hanger systems built for organized daily laundry.",
    photos: [
      {
        src: "/images/cloth-drying/balcony-drying-hanger.jpg",
        label: "Ceiling Pulley",
        alt: "Modern apartment utility balcony with ceiling-mounted cloth drying hanger",
      },
      {
        src: "/images/safety-nets/balcony-safety-net.jpg",
        label: "Balcony Space",
        alt: "Clean sunlit residential balcony kept clutter-free",
      },
    ],
    highlights: [
      { icon: Sparkles, title: "Floor-Free", desc: "Keeps balcony walkways completely open." },
      { icon: SlidersHorizontal, title: "Smooth Pulleys", desc: "Lower & raise each rod independently." },
      { icon: Home, title: "Compact Fit", desc: "Ideal for utility & main balconies." },
      { icon: Wrench, title: "Custom Lengths", desc: "Sized cleanly for your ceiling span." },
    ],
    checklistTitle: "Designed for Everyday Convenience",
    checklist: [
      "Ceiling-mounted overhead rods save valuable floor space",
      "Individual cord control anchored to a neat wall cleat",
      "Custom sizing for compact apartments & wide balconies",
    ],
    ctaHeadline: "Ready to Upgrade Your Balcony With a Drying Hanger?",
  },
};

const serviceNavPills: { label: string; slug: ServiceSlug; href: string }[] = [
  { label: "Invisible Grills", slug: "invisible-grills", href: "/invisible-grills" },
  { label: "Sports Nets", slug: "sports-nets", href: "/sports-nets" },
  { label: "Safety Nets", slug: "safety-nets", href: "/safety-nets" },
  { label: "Hangers", slug: "cloth-drying-hangers", href: "/cloth-drying-hangers" },
];

const detailTabs = [
  { id: "overview", label: "Overview" },
  { id: "spaces", label: "Spaces" },
  { id: "process", label: "Process" },
  { id: "faqs", label: "FAQs" },
] as const;

type DetailTabId = (typeof detailTabs)[number]["id"];

const spaceIcons = [Building2, LayoutGrid, Home, Compass];

interface MobileServicePageViewProps {
  slug: ServiceSlug;
}

export function MobileServicePageView({ slug }: MobileServicePageViewProps) {
  const { openQuoteModal } = useQuoteModal();
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<DetailTabId>("overview");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const service = getServiceBySlug(slug)!;
  const config = serviceConfigs[slug];
  const activePhoto = config.photos[activePhotoIdx] ?? config.photos[0];
  const otherServices = servicesData.filter((s) => s.slug !== slug);

  return (
    <div className="bg-[#F6F8F3] pt-[80px] pb-7 text-[#243631]">
      <div className="mx-auto max-w-md px-4 space-y-3.5">
        {/* Top Quick Service Switcher */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pt-1 pb-0.5">
          {serviceNavPills.map((pill) => {
            const isActive = pill.slug === slug;
            return (
              <Link
                key={pill.href}
                href={pill.href}
                className={cn(
                  "inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3.5 py-1 font-heading text-[11.5px] font-bold transition-colors",
                  isActive
                    ? "bg-[#073B35] text-[#A5E849] shadow-xs"
                    : "border border-[#DCE6DE] bg-white text-[#073B35]"
                )}
              >
                {pill.label}
              </Link>
            );
          })}
        </div>

        {/* 1. Interactive Photo Showcase Card */}
        <div className="overflow-hidden rounded-[24px] border border-[#DCE6DE] bg-white shadow-[0_14px_34px_-16px_rgba(7,59,53,0.2)]">
          <div className="relative aspect-[4/3] w-full bg-[#073B35]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.src}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052B26]/82 via-transparent to-black/10" />

            {/* Bottom Title & Interactive Thumbnail Strip */}
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-3">
              <div>
                <h1 className="font-heading text-[22px] font-extrabold leading-[1.12] text-white drop-shadow-xs">
                  {service.title}
                </h1>
                <p className="mt-0.5 text-[11.5px] text-white/85">
                  {config.shortSubtitle}
                </p>
              </div>

              {config.photos.length > 1 && (
                <div className="flex shrink-0 items-center gap-1.5 rounded-[12px] bg-black/35 p-1 backdrop-blur-md">
                  {config.photos.map((photo, idx) => (
                    <button
                      key={photo.label}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      aria-label={`View ${photo.label}`}
                      className={cn(
                        "relative h-9 w-9 overflow-hidden rounded-[8px] border-2 transition-all cursor-pointer",
                        idx === activePhotoIdx
                          ? "border-[#A5E849] scale-105"
                          : "border-white/30 opacity-75"
                      )}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.label}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Summary & Paired CTA Bar */}
          <div className="p-4">
            <p className="text-xs leading-relaxed text-[#71817A]">
              {config.summaryText}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => openQuoteModal(config.serviceOption)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-[11px] bg-[#A5E849] px-3 py-2 font-heading text-xs font-bold text-[#073B35] shadow-xs active:scale-[0.98] cursor-pointer"
              >
                Get Free Quote
              </button>
              <a
                href={getWhatsAppUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[11px] bg-[#073B35] px-3 py-2 font-heading text-xs font-semibold text-white active:scale-[0.98]"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#A5E849]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. Interactive Segmented App Tabs */}
        <div>
          <div
            role="tablist"
            aria-label={`${service.title} details`}
            className="grid grid-cols-4 gap-1 rounded-[15px] border border-[#DCE6DE] bg-white p-1 shadow-[0_6px_18px_-12px_rgba(7,59,53,0.14)]"
          >
            {detailTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "min-h-[38px] rounded-[11px] font-heading text-[11.5px] font-bold transition-all cursor-pointer",
                    isActive
                      ? "bg-[#073B35] text-[#A5E849] shadow-2xs"
                      : "text-[#71817A] hover:text-[#073B35]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div className="mt-3">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {/* 2x2 Highlight Bento Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {config.highlights.map(({ icon: Icon, title, desc }) => (
                      <div
                        key={title}
                        className="rounded-[18px] border border-[#DCE6DE] bg-white p-3.5 shadow-[0_6px_16px_-12px_rgba(7,59,53,0.14)]"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#E4F0E9] text-[#0D7565]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <h2 className="mt-3 font-heading text-[13px] font-bold text-[#073B35]">
                          {title}
                        </h2>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#71817A]">
                          {desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Checklist Card */}
                  <div className="rounded-[20px] border border-[#DCE6DE] bg-white p-4 shadow-[0_6px_16px_-12px_rgba(7,59,53,0.12)]">
                    <h2 className="font-heading text-sm font-extrabold text-[#073B35]">
                      {config.checklistTitle}
                    </h2>
                    <ul className="mt-3 space-y-2.5">
                      {config.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-[#243631]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7565]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "spaces" && (
                <motion.div
                  key="spaces"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden rounded-[20px] border border-[#DCE6DE] bg-white divide-y divide-[#DCE6DE]/70 shadow-[0_8px_22px_-14px_rgba(7,59,53,0.14)]"
                >
                  {service.applications.map((app, idx) => {
                    const Icon = spaceIcons[idx % spaceIcons.length];
                    return (
                      <div key={app.title} className="flex items-start gap-3.5 p-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E4F0E9] text-[#0D7565]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <div>
                          <h2 className="font-heading text-sm font-bold text-[#073B35]">
                            {app.title}
                          </h2>
                          <p className="mt-1 text-xs leading-relaxed text-[#71817A]">
                            {app.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === "process" && (
                <motion.div
                  key="process"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-[20px] border border-[#DCE6DE] bg-white p-4 shadow-[0_8px_22px_-14px_rgba(7,59,53,0.14)]"
                >
                  <ol className="space-y-4">
                    {installationSteps.map((step, idx) => (
                      <li key={step.step} className="relative flex gap-3.5">
                        {idx < installationSteps.length - 1 && (
                          <span
                            className="pointer-events-none absolute left-4 top-9 bottom-[-1rem] w-[2px] bg-[#E4F0E9]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#073B35] font-heading text-[11px] font-bold text-[#A5E849]">
                          {step.step}
                        </span>
                        <div className="pt-0.5">
                          <h2 className="font-heading text-sm font-bold text-[#073B35]">
                            {step.title}
                          </h2>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#71817A]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              )}

              {activeTab === "faqs" && (
                <motion.div
                  key="faqs"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2.5"
                >
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.question}
                        className="overflow-hidden rounded-[16px] border border-[#DCE6DE] bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left font-heading text-xs font-bold text-[#073B35] cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 shrink-0 text-[#0D7565] transition-transform duration-200",
                              isOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <div className="border-t border-[#DCE6DE]/60 bg-[#F6F8F3]/60 px-4 py-3 text-xs leading-relaxed text-[#71817A]">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3. Compact Dark Forest Quote Banner */}
        <div className="relative overflow-hidden rounded-[22px] bg-[#073B35] p-5 text-white shadow-[0_14px_30px_-14px_rgba(7,59,53,0.45)]">
          <div
            className="pointer-events-none absolute inset-0 arch-vertical-lines opacity-20"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5E849]">
              Free Site Assessment
            </span>
            <h2 className="mt-1 font-heading text-lg font-extrabold leading-snug text-white">
              {config.ctaHeadline}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#E4F0E9]/80">
              Share your requirement and receive a tailored quotation after site
              measurement.
            </p>
            <button
              type="button"
              onClick={() => openQuoteModal(config.serviceOption)}
              className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#A5E849] px-4 py-2 font-heading text-xs font-bold text-[#073B35] active:scale-[0.98] cursor-pointer"
            >
              <span>Request Free Quotation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4. Compact Horizontal "Other Services" Strip */}
        <div>
          <h2 className="font-heading text-sm font-extrabold text-[#073B35]">
            Explore Other Solutions
          </h2>
          <div className="no-scrollbar mt-2.5 -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="flex w-[165px] shrink-0 flex-col overflow-hidden rounded-[16px] border border-[#DCE6DE] bg-white shadow-2xs"
              >
                <div className="relative aspect-[16/10] w-full bg-[#E4F0E9]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="165px"
                    className="object-cover"
                  />
                </div>
                <div className="p-2.5">
                  <p className="font-heading text-xs font-bold text-[#073B35]">
                    {item.shortTitle}
                  </p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#0D7565]">
                    Explore <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
