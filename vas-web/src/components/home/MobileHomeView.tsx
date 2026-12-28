"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  GalleryHorizontalEnd,
  LayoutGrid,
  MessageCircle,
  Phone,
  Search,
  X,
} from "lucide-react";
import { businessConfig, getPhoneHref, getWhatsAppUrl } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import type { ServiceOptionValue } from "@/types";

const archCategories = [
  {
    label: "Invisible Grills",
    href: "/invisible-grills",
    image: "/images/mobile-categories/invisible-grills.jpg",
  },
  {
    label: "Sports Nets",
    href: "/sports-nets",
    image: "/images/mobile-categories/sports-nets.jpg",
  },
  {
    label: "Safety Nets",
    href: "/safety-nets",
    image: "/images/mobile-categories/safety-nets.jpg",
  },
  {
    label: "Hangers",
    href: "/cloth-drying-hangers",
    image: "/images/mobile-categories/drying-hangers.jpg",
  },
];

interface MobileServiceItem {
  title: string;
  description: string;
  image: string;
}

interface MobileServiceGroup {
  id: string;
  title: string;
  href: string;
  serviceOption: ServiceOptionValue;
  items: MobileServiceItem[];
}

const mobileServiceGroups: MobileServiceGroup[] = [
  {
    id: "invisible-grills",
    title: "Invisible Grills",
    href: "/invisible-grills",
    serviceOption: "Invisible Grills",
    items: [
      {
        title: "Balcony Invisible Grills",
        description: "Open views with sleek vertical protection.",
        image: "/images/hero/balcony-invisible-grill.jpg",
      },
      {
        title: "Window Invisible Grills",
        description: "Discreet modern grills preserving daylight.",
        image: "/images/invisible-grills/window-grill.jpg",
      },
      {
        title: "Staircase Invisible Grills",
        description: "Clean low-visibility cable layout for stairs.",
        image: "/images/invisible-grills/close-up-grill.jpg",
      },
      {
        title: "Open Area Invisible Grills",
        description: "Protection for terraces and open corridors.",
        image: "/images/applications/villa-terrace.jpg",
      },
      {
        title: "Customized Grills",
        description: "Tailored measurements for your exact space.",
        image: "/images/invisible-grills/close-up-grill.jpg",
      },
    ],
  },
  {
    id: "sports-nets",
    title: "Sports Nets",
    href: "/sports-nets",
    serviceOption: "Sports Nets",
    items: [
      {
        title: "Cricket Practice Nets",
        description: "Batting & bowling lanes for turfs and academies.",
        image: "/images/sports-nets/sports-facility-hero.jpg",
      },
      {
        title: "Badminton Court Nets",
        description: "Boundary & divider nets for indoor courts.",
        image: "/images/sports-nets/badminton-cricket.jpg",
      },
      {
        title: "Football Ground Nets",
        description: "High-span perimeter and ball-stop netting.",
        image: "/images/sports-nets/sports-facility-hero.jpg",
      },
      {
        title: "Volleyball Court Nets",
        description: "Protective netting for indoor & outdoor play.",
        image: "/images/sports-nets/badminton-cricket.jpg",
      },
      {
        title: "Multi-Sport Facility Nets",
        description: "Full-boundary coverage for sports arenas.",
        image: "/images/sports-nets/sports-facility-hero.jpg",
      },
      {
        title: "Playground Nets",
        description: "Protective barriers for school play zones.",
        image: "/images/sports-nets/badminton-cricket.jpg",
      },
    ],
  },
  {
    id: "safety-nets",
    title: "Safety Nets",
    href: "/safety-nets",
    serviceOption: "Safety Nets",
    items: [
      {
        title: "Balcony Safety Nets",
        description: "Full-height taut netting for apartment balconies.",
        image: "/images/safety-nets/balcony-safety-net.jpg",
      },
      {
        title: "Children Safety Nets",
        description: "Extra protection around elevated home openings.",
        image: "/images/safety-nets/balcony-safety-net.jpg",
      },
      {
        title: "Pet Safety Nets",
        description: "Safer balconies and windows for pets at home.",
        image: "/images/invisible-grills/window-grill.jpg",
      },
      {
        title: "Bird Protection Nets",
        description: "Keep balconies clean while preserving airflow.",
        image: "/images/safety-nets/balcony-safety-net.jpg",
      },
      {
        title: "Duct Area Safety Nets",
        description: "Clean coverage for building ducts and shafts.",
        image: "/images/applications/villa-terrace.jpg",
      },
      {
        title: "Open Terrace Nets",
        description: "Custom coverage for terraces and open spaces.",
        image: "/images/applications/villa-terrace.jpg",
      },
    ],
  },
  {
    id: "cloth-drying-hangers",
    title: "Cloth Drying Hangers",
    href: "/cloth-drying-hangers",
    serviceOption: "Cloth Drying Hangers",
    items: [
      {
        title: "Ceiling Cloth Hangers",
        description: "Overhead drying keeping balcony floors clear.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
      },
      {
        title: "Balcony Cloth Hangers",
        description: "Retractable drying rods for tidy balconies.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
      },
      {
        title: "Pull & Dry Hangers",
        description: "Smooth individual pulley rods for daily use.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
      },
      {
        title: "Wall-Mounted Hangers",
        description: "Compact foldable drying for narrow spaces.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
      },
      {
        title: "Customized Hangers",
        description: "Rod lengths tailored to your balcony layout.",
        image: "/images/cloth-drying/balcony-drying-hanger.jpg",
      },
    ],
  },
];

const heroCards = [
  {
    badge: "INVISIBLE GRILLS",
    title: "Modern Invisible Grills for Balconies",
    subtitle: "Unobstructed open views with refined architectural safety",
    image: "/images/hero/balcony-invisible-grill.jpg",
    serviceOption: "Invisible Grills" as ServiceOptionValue,
  },
  {
    badge: "SPORTS NETS",
    title: "Custom Sports & Turf Perimeter Nets",
    subtitle: "Cricket, badminton, football & academy court enclosures",
    image: "/images/sports-nets/sports-facility-hero.jpg",
    serviceOption: "Sports Nets" as ServiceOptionValue,
  },
  {
    badge: "SAFETY NETS",
    title: "Dependable Balcony Safety Nets",
    subtitle: "Everyday protection for families, children, and pets",
    image: "/images/safety-nets/balcony-safety-net.jpg",
    serviceOption: "Safety Nets" as ServiceOptionValue,
  },
  {
    badge: "CLOTH DRYING HANGERS",
    title: "Space-Saving Ceiling Drying Systems",
    subtitle: "Keep your balcony floor clear and organized every day",
    image: "/images/cloth-drying/balcony-drying-hanger.jpg",
    serviceOption: "Cloth Drying Hangers" as ServiceOptionValue,
  },
];

export function MobileHomeView() {
  const { openQuoteModal } = useQuoteModal();
  const [searchQuery, setSearchQuery] = useState("");
  const [heroIdx, setHeroIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [viewModes, setViewModes] = useState<Record<string, "scroll" | "list">>(
    {}
  );
  const hasPhone = Boolean(businessConfig.contact.phone);

  const getViewMode = (groupId: string): "scroll" | "list" =>
    viewModes[groupId] ?? "scroll";

  const setGroupViewMode = (groupId: string, mode: "scroll" | "list") => {
    setViewModes((prev) => ({ ...prev, [groupId]: mode }));
  };

  const activeHero = heroCards[heroIdx];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideDir(1);
      setHeroIdx((prev) => (prev + 1) % heroCards.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return mobileServiceGroups;
    return mobileServiceGroups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            group.title.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [searchQuery]);

  return (
    <div className="bg-[#F6F8F3] pt-[80px] pb-8 text-[#243631]">
      <div className="mx-auto max-w-md px-4 space-y-3.5">
        {/* 1. Full-Bleed Sliding Hero Image Banner */}
        <div
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 36) {
              if (diff > 0) {
                setSlideDir(1);
                setHeroIdx((prev) => (prev + 1) % heroCards.length);
              } else {
                setSlideDir(-1);
                setHeroIdx(
                  (prev) => (prev - 1 + heroCards.length) % heroCards.length
                );
              }
            }
            setTouchStartX(null);
          }}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#073B35] text-white shadow-[0_14px_34px_-12px_rgba(7,59,53,0.4)]"
        >
          <AnimatePresence initial={false} custom={slideDir} mode="popLayout">
            <motion.div
              key={activeHero.badge}
              custom={slideDir}
              initial={{ x: slideDir > 0 ? "100%" : "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: slideDir > 0 ? "-100%" : "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeHero.image}
                alt={activeHero.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052B26]/90 via-[#052B26]/35 to-black/10" />

              <div className="absolute inset-x-4 bottom-4 flex flex-col justify-end">
                <h1 className="font-heading text-[18px] font-extrabold leading-[1.18] text-white drop-shadow-xs">
                  {activeHero.title}
                </h1>
                <p className="mt-1 line-clamp-1 text-[11.5px] text-white/85">
                  {activeHero.subtitle}
                </p>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => openQuoteModal(activeHero.serviceOption)}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#A5E849] px-3.5 py-1 font-heading text-[11.5px] font-bold text-[#073B35] shadow-xs active:scale-[0.98] cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 2. Pill Search Bar */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D7565]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search invisible grills, sports nets, safety..."
            aria-label="Search protection solutions"
            className="min-h-[46px] w-full rounded-full border border-[#DCE6DE] bg-white pl-11 pr-10 text-xs font-medium text-[#243631] placeholder:text-[#71817A]/80 shadow-[0_4px_14px_-6px_rgba(7,59,53,0.1)] focus:border-[#0D7565] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#F6F8F3] text-[#71817A]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* 3. Four Borderless House-Shaped 3D Pastel Category Tiles */}
        <div className="relative">
          {/* Shared SVG House Silhouette ClipPath (Overhanging Eaves + Chimney + Rounded Base) */}
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <clipPath id="vas-house-clip" clipPathUnits="objectBoundingBox">
                <path d="M 0.50,0.03 L 0.98,0.34 Q 1.00,0.36 0.98,0.38 L 0.89,0.38 L 0.89,0.92 Q 0.89,1.00 0.81,1.00 L 0.19,1.00 Q 0.11,1.00 0.11,0.92 L 0.11,0.38 L 0.02,0.38 Q 0.00,0.36 0.02,0.34 L 0.19,0.23 L 0.19,0.11 Q 0.19,0.09 0.21,0.09 L 0.27,0.09 Q 0.29,0.09 0.29,0.11 L 0.29,0.17 Z" />
              </clipPath>
            </defs>
          </svg>

          <div className="grid grid-cols-4 gap-2">
            {archCategories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-[90%] max-w-[75px] drop-shadow-[0_5px_10px_rgba(7,59,53,0.16)] transition-transform duration-200 active:scale-95">
                  <div
                    className="relative aspect-[1/1.05] w-full overflow-hidden bg-[#F6F8F3]"
                    style={{ clipPath: "url(#vas-house-clip)" }}
                  >
                    <Image
                      src={cat.image}
                      alt={cat.label}
                      fill
                      sizes="76px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
                <span className="mt-1.5 font-heading text-[11px] font-bold leading-[1.2] text-[#073B35]">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* 4. Categorized Services Showcase (All Services in Priority Order) */}
        <div className="space-y-4 pt-0.5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[18px] font-extrabold text-[#073B35]">
              {searchQuery ? "Matching Services" : "Our Services"}
            </h2>
            <span className="text-[11px] font-semibold text-[#0D7565]">
              4 Categories
            </span>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="rounded-[18px] border border-[#DCE6DE] bg-white p-5 text-center">
              <p className="text-xs font-medium text-[#71817A]">
                No matching service found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => openQuoteModal("Other Requirements")}
                className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#073B35] px-4 py-1.5 font-heading text-xs font-semibold text-[#A5E849]"
              >
                Request Custom Requirement
              </button>
            </div>
          ) : (
            filteredGroups.map((group) => {
              const mode = getViewMode(group.id);
              return (
                <section key={group.id} className="space-y-3">
                  {/* Category Heading + Scroll/List View Switcher on Same Line */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[16px] font-extrabold text-[#073B35]">
                      {group.title}
                    </h3>

                    <div
                      role="group"
                      aria-label={`${group.title} view mode`}
                      className="inline-flex items-center gap-0.5 rounded-[10px] border border-[#DCE6DE] bg-white p-0.5 shadow-2xs"
                    >
                      <button
                        type="button"
                        onClick={() => setGroupViewMode(group.id, "scroll")}
                        aria-label={`Scrollable cards view for ${group.title}`}
                        aria-pressed={mode === "scroll"}
                        className={`flex h-7 w-7 items-center justify-center rounded-[7px] transition-colors cursor-pointer ${mode === "scroll"
                          ? "bg-[#073B35] text-[#A5E849]"
                          : "text-[#71817A] hover:text-[#073B35]"
                          }`}
                      >
                        <GalleryHorizontalEnd
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => setGroupViewMode(group.id, "list")}
                        aria-label={`List view for ${group.title}`}
                        aria-pressed={mode === "list"}
                        className={`flex h-7 w-7 items-center justify-center rounded-[7px] transition-colors cursor-pointer ${mode === "list"
                          ? "bg-[#073B35] text-[#A5E849]"
                          : "text-[#71817A] hover:text-[#073B35]"
                          }`}
                      >
                        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div
                    className={
                      mode === "scroll"
                        ? "no-scrollbar -mr-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pr-4 pb-1"
                        : "grid grid-cols-2 gap-3"
                    }
                  >
                    {group.items.map((item) => (
                      <article
                        key={item.title}
                        className={`flex flex-col overflow-hidden rounded-[16px] border border-[#DCE6DE] bg-white shadow-[0_6px_18px_-10px_rgba(7,59,53,0.14)] ${mode === "scroll"
                          ? "w-[calc(50%-6px)] shrink-0 snap-start"
                          : ""
                          }`}
                      >
                        <div className="relative aspect-[16/11] w-full bg-[#E4F0E9]">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="180px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col p-2.5">
                          <h4 className="font-heading text-[12.5px] font-bold leading-snug text-[#073B35]">
                            {item.title}
                          </h4>
                          <p className="mt-1 flex-1 line-clamp-2 text-[10.5px] leading-relaxed text-[#71817A]">
                            {item.description}
                          </p>

                          <div className="mt-2.5 flex items-center gap-1.5">
                            {hasPhone ? (
                              <a
                                href={getPhoneHref()}
                                className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1 rounded-[9px] bg-[#073B35] px-2 py-1 font-heading text-[11px] font-semibold text-white"
                              >
                                <Phone
                                  className="h-3 w-3 text-[#A5E849]"
                                  aria-hidden="true"
                                />
                                <span>Call</span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  openQuoteModal(group.serviceOption)
                                }
                                className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1 rounded-[9px] bg-[#073B35] px-2 py-1 font-heading text-[11px] font-semibold text-white cursor-pointer"
                              >
                                <span>Enquire</span>
                              </button>
                            )}

                            <a
                              href={getWhatsAppUrl(
                                `Hello Vijay and Sons, I am interested in ${item.title}. Please share more details.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp enquiry for ${item.title}`}
                              className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] border border-[#DCE6DE] bg-[#F6F8F3] text-[#0D7565]"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
