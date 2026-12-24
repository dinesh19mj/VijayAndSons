"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Info,
  X,
} from "lucide-react";
import { galleryItems } from "@/config/services";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import { cn } from "@/lib/utils";
import type { ServiceOptionValue } from "@/types";

const mobileFilters: { label: string; value: "All" | ServiceOptionValue }[] = [
  { label: "All", value: "All" },
  { label: "Invisible Grills", value: "Invisible Grills" },
  { label: "Sports Nets", value: "Sports Nets" },
  { label: "Safety Nets", value: "Safety Nets" },
  { label: "Hangers", value: "Cloth Drying Hangers" },
];

export function MobileProjectsView() {
  const { openQuoteModal } = useQuoteModal();
  const [activeFilter, setActiveFilter] = useState<"All" | ServiceOptionValue>(
    "All"
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const activeItem =
    lightboxIdx !== null ? filteredItems[lightboxIdx] : null;

  const goNext = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % filteredItems.length);
  };

  const goPrev = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx(
      (lightboxIdx - 1 + filteredItems.length) % filteredItems.length
    );
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIdx]);

  return (
    <div className="bg-[#F6F8F3] pt-[80px] pb-7 text-[#243631]">
      <div className="mx-auto max-w-md px-4 space-y-3.5">
        {/* Compact Header */}
        <div className="flex items-end justify-between gap-2 pt-1">
          <div>
            <h1 className="font-heading text-[22px] font-extrabold leading-tight text-[#073B35]">
              Project <span className="text-[#0D7565]">Gallery</span>
            </h1>
            <p className="mt-0.5 text-xs text-[#71817A]">
              Tap any photo to inspect full screen
            </p>
          </div>
          <span className="rounded-full border border-[#DCE6DE] bg-white px-2.5 py-1 font-heading text-[10.5px] font-bold text-[#073B35]">
            {filteredItems.length}{" "}
            {filteredItems.length === 1 ? "Photo" : "Photos"}
          </span>
        </div>

        {/* Single-Line Swipeable Filter Pills (No Scrollbar) */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5"
        >
          {mobileFilters.map((f) => {
            const isActive = activeFilter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(f.value);
                  setLightboxIdx(null);
                }}
                className={cn(
                  "min-h-[34px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1 font-heading text-[11.5px] font-bold transition-all cursor-pointer",
                  isActive
                    ? "bg-[#073B35] text-[#A5E849] shadow-xs"
                    : "border border-[#DCE6DE] bg-white text-[#073B35]"
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Editorial 2-Column Gallery Grid (First Photo Featured Full-Width) */}
        <div className="grid grid-cols-2 gap-3">
          {filteredItems.map((item, idx) => {
            const isFeatured = idx === 0;
            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setLightboxIdx(idx)}
                aria-label={`View ${item.title}`}
                className={cn(
                  "group relative overflow-hidden rounded-[20px] border border-[#DCE6DE] bg-[#073B35] text-left shadow-[0_10px_24px_-14px_rgba(7,59,53,0.22)] cursor-pointer",
                  isFeatured ? "col-span-2 aspect-[16/10]" : "aspect-[4/4.6]"
                )}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={isFeatured ? "100vw" : "50vw"}
                  className="object-cover transition-transform duration-500 group-active:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052B26]/88 via-[#052B26]/20 to-transparent" />

                {/* Top Badges */}
                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#073B35]/80 px-2.5 py-0.5 text-[9.5px] font-bold text-[#A5E849] backdrop-blur-sm">
                    {item.category}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-3 bottom-3">
                  <p
                    className={cn(
                      "font-heading font-bold leading-snug text-white drop-shadow-xs",
                      isFeatured ? "text-sm" : "line-clamp-2 text-xs"
                    )}
                  >
                    {item.title}
                  </p>
                  {isFeatured && (
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-white/80">
                      {item.caption}
                    </p>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Subtle Demonstration Reference Note */}
        <p className="flex items-start gap-2 rounded-[14px] border border-[#DCE6DE] bg-white px-3.5 py-2.5 text-[11px] leading-relaxed text-[#71817A]">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D7565]"
            aria-hidden="true"
          />
          <span>
            Demonstration visuals shown for style reference; verified Vijay and
            Sons installation photographs will be published here as added.
          </span>
        </p>

        {/* Compact Dark Forest Quote Card */}
        <div className="relative overflow-hidden rounded-[22px] bg-[#073B35] p-5 text-white shadow-[0_14px_30px_-14px_rgba(7,59,53,0.45)]">
          <div
            className="pointer-events-none absolute inset-0 arch-vertical-lines opacity-20"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5E849]">
              Custom Installation
            </span>
            <h2 className="mt-1 font-heading text-lg font-extrabold leading-snug text-white">
              Want a Similar Setup for Your Space?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#E4F0E9]/80">
              Tell us about your balcony, window, or sports court for a tailored
              quotation.
            </p>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#A5E849] px-4 py-2 font-heading text-xs font-bold text-[#073B35] active:scale-[0.98] cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Light-Theme Full-Screen Swipeable Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F6F8F3]/85 p-4 backdrop-blur-md"
            onClick={() => setLightboxIdx(null)}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = touchStartX - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 40) {
                if (diff > 0) goNext();
                else goPrev();
              }
              setTouchStartX(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[24px] border border-[#DCE6DE] bg-white text-[#243631] shadow-[0_28px_70px_-20px_rgba(7,59,53,0.28)]"
            >
              {/* Clean Top Header Row */}
              <div className="flex items-center justify-between gap-3 border-b border-[#DCE6DE]/70 px-4 py-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="truncate rounded-full bg-[#E4F0E9] px-3 py-1 text-[10.5px] font-bold text-[#073B35]">
                    {activeItem.category}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-heading text-xs font-semibold text-[#71817A]">
                    {lightboxIdx + 1} / {filteredItems.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE6DE] bg-[#F6F8F3] text-[#073B35] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Clean Full-Bleed Image Stage */}
              <div className="relative aspect-[16/11] w-full bg-[#E4F0E9]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE6DE] bg-white/90 text-[#073B35] shadow-md backdrop-blur-sm cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE6DE] bg-white/90 text-[#073B35] shadow-md backdrop-blur-sm cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Properly Aligned Caption Footer */}
              <div className="p-4 sm:p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0D7565]">
                  {activeItem.installationType}
                </p>
                <h2 className="mt-1 font-heading text-base font-extrabold leading-snug text-[#073B35]">
                  {activeItem.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#71817A]">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
