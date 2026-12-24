"use client";

import type { MouseEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { servicesData } from "@/config/services";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

function TiltCard({ children, className, delay = 0 }: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);
  const rotateY = useTransform(smoothX, [0, 1], [-4, 4]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
              }
        }
        className={cn("relative h-full will-change-transform", className)}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function FeaturedServices() {
  const { openQuoteModal } = useQuoteModal();
  const prefersReducedMotion = useReducedMotion();
  const primaryServices = servicesData.filter((s) => s.priority === "primary");
  const secondaryServices = servicesData.filter(
    (s) => s.priority === "secondary"
  );

  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-[#F6F8F3] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header with Masked Line Reveal */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 shadow-2xs"
          >
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
              Specialized Protection
            </span>
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
          </motion.div>

          <div className="mt-4 overflow-hidden pb-1">
            <motion.h2
              initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-heading text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#073B35]"
            >
              Our Specialized{" "}
              <span className="relative inline-block text-[#0D7565]">
                Solutions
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
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#71817A] sm:text-base"
          >
            Thoughtfully designed protection systems for modern homes, sports
            facilities and everyday spaces.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-6 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-5 py-2 font-heading text-xs font-semibold text-[#073B35] shadow-[0_6px_18px_-8px_rgba(7,59,53,0.16)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#073B35] hover:bg-[#073B35] hover:text-[#A5E849] cursor-pointer"
            >
              <Sparkles
                className="h-3.5 w-3.5 text-[#0D7565] transition-colors duration-300 group-hover:text-[#A5E849]"
                aria-hidden="true"
              />
              <span>Need help choosing? Get a Quote</span>
            </button>
          </motion.div>
        </div>

        {/* Row 1: Primary Specialties — 3D Spring Tilt Split Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {primaryServices.map((service, index) => {
            const isDarkCard = index === 1;
            return (
              <TiltCard
                key={service.slug}
                delay={index * 0.1}
                className={cn(
                  "group grid grid-cols-1 overflow-hidden rounded-[22px] border transition-shadow duration-300 sm:grid-cols-12",
                  isDarkCard
                    ? "border-[#0D7565]/40 bg-[#073B35] text-white shadow-[0_22px_48px_-18px_rgba(7,59,53,0.42)] hover:shadow-[0_32px_65px_-16px_rgba(7,59,53,0.55)]"
                    : "border-[#DCE6DE] bg-white text-[#243631] shadow-[var(--shadow-card)] hover:shadow-[0_28px_55px_-18px_rgba(7,59,53,0.18)]"
                )}
              >
                {/* Framed Image */}
                <div className="relative aspect-[16/10] sm:aspect-auto sm:col-span-5 sm:min-h-[250px] overflow-hidden bg-[#062E29]">
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.7,
                      delay: 0.08 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 24vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062E29]/35 via-transparent to-transparent" />
                </div>

                {/* Compact Content Column */}
                <div className="relative z-10 flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                  <div>
                    <h3
                      className={cn(
                        "font-heading text-xl font-bold sm:text-[22px]",
                        isDarkCard ? "text-white" : "text-[#073B35]"
                      )}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={cn(
                        "mt-2 text-xs leading-relaxed sm:text-[13.5px]",
                        isDarkCard ? "text-[#E4F0E9]/80" : "text-[#71817A]"
                      )}
                    >
                      {service.description}
                    </p>

                    {/* Compact Feature Chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.features.slice(0, 3).map((feat) => (
                        <span
                          key={feat}
                          className={cn(
                            "rounded-[7px] px-2.5 py-1 text-[11px] font-medium",
                            isDarkCard
                              ? "border border-white/12 bg-white/8 text-[#E4F0E9]"
                              : "bg-[#E4F0E9]/70 text-[#073B35]"
                          )}
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-5 flex items-center justify-between border-t pt-4 border-current/10">
                    <Link
                      href={`/${service.slug}`}
                      className={cn(
                        "inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.1em] transition-colors sm:text-[13px]",
                        isDarkCard
                          ? "text-[#A5E849] hover:text-white"
                          : "text-[#073B35] hover:text-[#0D7565]"
                      )}
                    >
                      <span>{service.ctaLabel}</span>
                    </Link>

                    <Link
                      href={`/${service.slug}`}
                      aria-label={service.ctaLabel}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ease-out group-hover:rotate-45 group-hover:scale-110",
                        isDarkCard
                          ? "bg-[#A5E849] text-[#073B35]"
                          : "bg-[#073B35] text-[#A5E849] group-hover:bg-[#0D7565]"
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Row 2: Supporting Solutions — 3D Tilt Compact Mini Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {secondaryServices.map((service, index) => (
            <TiltCard
              key={service.slug}
              delay={0.12 + index * 0.1}
              className="group overflow-hidden rounded-[18px] border border-[#DCE6DE] bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:border-[#0D7565]/45 hover:shadow-[0_24px_50px_-18px_rgba(7,59,53,0.18)]"
            >
              <Link
                href={`/${service.slug}`}
                className="relative z-10 flex items-center gap-4 p-3.5 sm:gap-5 sm:p-4"
              >
                {/* Compact Thumbnail */}
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[13px] bg-[#E4F0E9] sm:h-28 sm:w-32">
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="140px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                  </motion.div>
                </div>

                {/* Compact Copy */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-base font-bold text-[#073B35] transition-colors duration-200 group-hover:text-[#0D7565] sm:text-lg">
                    {service.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#71817A] sm:text-[13px]">
                    {service.description}
                  </p>
                </div>

                {/* Rotating Circular Arrow */}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE6DE] bg-[#F6F8F3] text-[#073B35] transition-all duration-300 ease-out group-hover:rotate-45 group-hover:scale-105 group-hover:border-[#073B35] group-hover:bg-[#073B35] group-hover:text-[#A5E849]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
