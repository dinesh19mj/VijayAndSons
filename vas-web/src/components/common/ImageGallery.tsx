"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryItem, ServiceOptionValue } from "@/types";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  items: GalleryItem[];
  showFilters?: boolean;
  initialCategory?: "All" | ServiceOptionValue;
}

const filterCategories: ("All" | ServiceOptionValue)[] = [
  "All",
  "Invisible Grills",
  "Sports Nets",
  "Safety Nets",
  "Cloth Drying Hangers",
];

export function ImageGallery({
  items,
  showFilters = true,
  initialCategory = "All",
}: ImageGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ServiceOptionValue
  >(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div>
      {showFilters && (
        <div className="mb-9 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter gallery by service category"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-[15px] border border-[#DCE6DE] bg-[#F6F8F3] p-1.5 shadow-[0_8px_24px_-14px_rgba(7,59,53,0.14)]"
          >
            {filterCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "min-h-[40px] rounded-[10px] px-4 py-2 font-heading text-xs font-semibold transition-all duration-200 sm:text-[13px] cursor-pointer",
                    isActive
                      ? "bg-[#073B35] text-[#A5E849] shadow-xs"
                      : "bg-transparent text-[#243631] hover:bg-white hover:text-[#073B35]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Responsive Masonry-Inspired Grid */}
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, idx) => (
          <motion.figure
            key={item.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="group relative break-inside-avoid overflow-hidden rounded-[20px] border border-[#DCE6DE] bg-white shadow-[var(--shadow-card)]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title} in lightbox`}
              className="relative block w-full overflow-hidden text-left cursor-pointer"
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden bg-[#E4F0E9]",
                  item.aspect === "tall"
                    ? "aspect-[4/5]"
                    : item.aspect === "wide"
                      ? "aspect-[16/10]"
                      : "aspect-[4/3]"
                )}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062E29]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#073B35]/80 text-[#A5E849] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="absolute left-3 top-3 rounded-full bg-[#073B35]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {item.category}
                </span>
              </div>

              <figcaption className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D7565]">
                    {item.installationType}
                  </span>
                </div>
                <h3 className="mt-1 font-heading text-base font-bold text-[#073B35]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#71817A] sm:text-sm">
                  {item.caption}
                </p>
              </figcaption>
            </button>
          </motion.figure>
        ))}
      </div>

      {/* Light-Theme Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F6F8F3]/85 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = touchStartX - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 45) {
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
              className="relative w-full max-w-4xl overflow-hidden rounded-[24px] border border-[#DCE6DE] bg-white text-[#243631] shadow-[0_28px_70px_-20px_rgba(7,59,53,0.28)]"
            >
              {/* Clean Top Header Row */}
              <div className="flex items-center justify-between gap-3 border-b border-[#DCE6DE]/70 px-5 py-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="truncate rounded-full bg-[#E4F0E9] px-3 py-1 text-xs font-bold text-[#073B35]">
                    {activeItem.category}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-heading text-xs font-semibold text-[#71817A]">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE6DE] bg-[#F6F8F3] text-[#073B35] hover:bg-[#E4F0E9] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#E4F0E9]">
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
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE6DE] bg-white/90 text-[#073B35] shadow-md backdrop-blur-sm hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE6DE] bg-white/90 text-[#073B35] shadow-md backdrop-blur-sm hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:px-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D7565]">
                  {activeItem.installationType}
                </p>
                <h3 className="mt-1 font-heading text-lg font-extrabold text-[#073B35]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#71817A] sm:text-sm">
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
