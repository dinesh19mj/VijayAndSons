"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  MessageSquareQuote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { testimonialsData } from "@/config/services";
import { getWhatsAppUrl } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";

const trustNotes = [
  {
    title: "Verified Installations Only",
    detail: "Every published review corresponds to a real completed installation.",
  },
  {
    title: "Direct Site Consultation",
    detail: "Speak directly with our team before deciding on any protection setup.",
  },
  {
    title: "Transparent Quotations",
    detail: "Clear estimates tailored to your exact balcony, window, or court layout.",
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openQuoteModal } = useQuoteModal();

  const verifiedReviews = testimonialsData.filter((t) => t.verified);

  return (
    <section className="bg-[#F6F8F3] py-16 sm:py-20 lg:py-24 border-t border-[#DCE6DE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 shadow-2xs">
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
              Customer Feedback
            </span>
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
          </div>

          <h2 className="mt-4 font-heading text-[clamp(2rem,3.6vw,2.95rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
            Trusted by <span className="text-[#0D7565]">Our Customers</span>
          </h2>
        </div>

        {verifiedReviews.length > 0 ? (
          <div className="mx-auto mt-11 max-w-4xl">
            <div className="relative overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-white p-7 shadow-[0_24px_60px_-26px_rgba(7,59,53,0.16)] sm:p-10">
              <MessageSquareQuote
                className="h-10 w-10 text-[#A5E849]"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={verifiedReviews[activeIndex].id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="mt-5 font-heading text-lg font-medium leading-relaxed text-[#073B35] sm:text-xl">
                    &ldquo;{verifiedReviews[activeIndex].reviewText}&rdquo;
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE6DE] pt-5">
                    <div>
                      <p className="font-heading text-base font-extrabold text-[#073B35]">
                        {verifiedReviews[activeIndex].customerName}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#71817A]">
                        {verifiedReviews[activeIndex].serviceCategory}
                        {verifiedReviews[activeIndex].location
                          ? ` • ${verifiedReviews[activeIndex].location}`
                          : ""}
                      </p>
                    </div>

                    {verifiedReviews[activeIndex].rating && (
                      <div
                        className="flex items-center gap-1 rounded-full bg-[#F6F8F3] px-3 py-1.5"
                        aria-label={`${verifiedReviews[activeIndex].rating} out of 5 stars`}
                      >
                        {Array.from({
                          length: verifiedReviews[activeIndex].rating || 0,
                        }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-[#A5E849] text-[#073B35]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {verifiedReviews.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + verifiedReviews.length) %
                        verifiedReviews.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE6DE] bg-white text-[#073B35] transition-colors hover:border-[#073B35] hover:bg-[#073B35] hover:text-[#A5E849] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <div className="flex items-center gap-1.5">
                  {verifiedReviews.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View review ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? "w-6 bg-[#073B35]"
                          : "w-2 bg-[#DCE6DE] hover:bg-[#0D7565]"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % verifiedReviews.length)
                  }
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE6DE] bg-white text-[#073B35] transition-colors hover:border-[#073B35] hover:bg-[#073B35] hover:text-[#A5E849] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Refined Editorial Placeholder — Zero Fabricated Reviews */
          <div className="mx-auto mt-11 max-w-5xl overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-white shadow-[0_24px_60px_-26px_rgba(7,59,53,0.14)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Narrative Panel */}
              <div className="p-7 sm:p-10 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E4F0E9] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#073B35]">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[#0D7565]"
                    aria-hidden="true"
                  />
                  Verified Feedback Standard
                </div>

                <h3 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-[#073B35] sm:text-[26px]">
                  Genuine Customer Reviews, Published as Verified.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#71817A] sm:text-[15px]">
                  We believe in earning trust honestly. Rather than displaying
                  placeholder ratings or unverified quotes, this space is
                  reserved exclusively for real feedback from Vijay and Sons
                  customers.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openQuoteModal()}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[12px] bg-[#073B35] px-5 py-2.5 font-heading text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D7565] sm:text-sm cursor-pointer"
                  >
                    <span>Speak With Our Team</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#A5E849]"
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[12px] border border-[#DCE6DE] bg-[#F6F8F3] px-5 py-2.5 font-heading text-xs font-bold text-[#073B35] transition-colors hover:border-[#0D7565] hover:bg-[#E4F0E9] sm:text-sm"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#0D7565]"
                      aria-hidden="true"
                    />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Right Subtle Mint Trust Panel */}
              <div className="flex flex-col justify-center gap-4 border-t border-[#DCE6DE] bg-[#F6F8F3]/85 p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                {trustNotes.map((note) => (
                  <div
                    key={note.title}
                    className="flex items-start gap-3 rounded-[14px] border border-[#DCE6DE]/80 bg-white p-4"
                  >
                    <span
                      className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#A5E849] ring-2 ring-[#073B35]/15"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading text-sm font-bold text-[#073B35]">
                        {note.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#71817A]">
                        {note.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
