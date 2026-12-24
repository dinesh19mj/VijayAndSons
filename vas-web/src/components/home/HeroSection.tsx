"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Layers,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { businessConfig, getPhoneHref, getWhatsAppUrl } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";

const servicePills = [
  { label: "Invisible Grills", href: "/invisible-grills" },
  { label: "Sports Nets", href: "/sports-nets" },
  { label: "Safety Nets", href: "/safety-nets" },
  { label: "Drying Hangers", href: "/cloth-drying-hangers" },
];

const heroHighlights = [
  { icon: ShieldCheck, line1: "Everyday", line2: "Safety" },
  { icon: Eye, line1: "Open", line2: "Views" },
  { icon: Layers, line1: "Custom", line2: "Fitment" },
  { icon: Wrench, line1: "Neat", line2: "Install" },
];

export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();
  const hasPhone = Boolean(businessConfig.contact.phone);

  return (
    <section
      className="relative overflow-hidden bg-[#F6F8F3] pt-[104px] pb-16 text-[#243631] lg:pt-[122px] lg:pb-24"
      style={{ fontFamily: "var(--font-poppins), ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Soft Light Architectural Atmospheric Wash */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(228,240,233,0.95),transparent_58%),radial-gradient(ellipse_at_12%_88%,rgba(165,232,73,0.12),transparent_45%)]"
        aria-hidden="true"
      />
      {/* Ultra-Subtle Architectural Vertical Micro-Cable Lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(7, 59, 53, 0.04) 1px, transparent 1px)",
          backgroundSize: "24px 100%",
        }}
        aria-hidden="true"
      />
      {/* Fine Architectural Hairline Accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[74px] h-px bg-gradient-to-r from-transparent via-[#DCE6DE] to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            {/* Bold Stacked Two-Tone Uppercase Headline (Poppins Black) */}
            <h1
              className="text-[clamp(2.25rem,4.6vw,3.85rem)] font-black uppercase leading-[1.02] tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              <span className="block text-[#073B35]">Protected Spaces</span>
              <span className="block text-[#0D7565]">Effortless Living</span>
            </h1>

            {/* Crisp Two-Line Supporting Copy */}
            <p className="mt-5 max-w-xl text-[15px] font-semibold leading-[1.55] text-[#243631] sm:text-[17px]">
              Invisible Grills, Sports Nets, Safety Nets &amp; Cloth Drying
              Systems tailored for modern homes, balconies, and sports spaces.
            </p>

            {/* Architectural Service Quick-Links (Single Row) */}
            <div className="mt-6 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:gap-2 sm:overflow-visible sm:pb-0">
              {servicePills.map((pill) => (
                <Link
                  key={pill.href}
                  href={pill.href}
                  className="group relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#DCE6DE] bg-white/95 px-2.5 py-1.5 text-[11.5px] font-semibold text-[#073B35] shadow-[0_4px_14px_-6px_rgba(7,59,53,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#073B35] hover:bg-[#073B35] hover:text-white xl:px-3 xl:text-[12px]"
                >
                  <span
                    className="h-3.5 w-[3px] shrink-0 rounded-full bg-[#A5E849] transition-all duration-200 group-hover:h-4"
                    aria-hidden="true"
                  />
                  <span>{pill.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#71817A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A5E849]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            {/* 4 Circular-Icon Benefit Highlights */}
            <div className="mt-7 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-6">
              {heroHighlights.map(({ icon: Icon, line1, line2 }) => (
                <div key={line1 + line2} className="flex items-center gap-2.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#073B35] text-[#A5E849] shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold leading-[1.25] text-[#073B35]">
                    {line1}
                    <br />
                    {line2}
                  </span>
                </div>
              ))}
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => openQuoteModal("Invisible Grills")}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-[14px] bg-[#A5E849] px-7 py-3.5 text-[15px] font-bold text-[#073B35] shadow-[0_12px_28px_-10px_rgba(7,59,53,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#96DC37] sm:w-auto cursor-pointer"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {hasPhone ? (
                <a
                  href={getPhoneHref()}
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-[14px] border border-[#DCE6DE] bg-white px-7 py-3.5 text-[15px] font-bold text-[#073B35] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D7565] hover:bg-[#E4F0E9]/50 sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-[#0D7565]" aria-hidden="true" />
                  <span>{businessConfig.contact.phone}</span>
                </a>
              ) : (
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-[14px] border border-[#DCE6DE] bg-white px-7 py-3.5 text-[15px] font-bold text-[#073B35] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D7565] hover:bg-[#E4F0E9]/50 sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-[#0D7565]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Layered Architectural Visual Stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            {/* Geometric Architectural Framing Accents */}
            <div
              className="pointer-events-none absolute -right-3 -top-3 hidden h-32 w-32 rounded-tr-[32px] border-r-[3px] border-t-[3px] border-[#A5E849] sm:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-28 w-28 rounded-br-[28px] bg-[#E4F0E9] sm:block"
              aria-hidden="true"
            />

            {/* Main Framed Photograph */}
            <div className="relative sm:pl-5 lg:pl-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border-4 border-white bg-[#E4F0E9] shadow-[0_28px_65px_-22px_rgba(7,59,53,0.24)] sm:aspect-[15/11] lg:min-h-[430px] xl:min-h-[465px] lg:rounded-[30px]">
                <Image
                  src="/images/hero/balcony-invisible-grill.jpg"
                  alt="Modern high-rise apartment balcony with sleek vertical invisible grill cables preserving an unobstructed open view"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                />
              </div>

              {/* Overlapping Secondary Architectural Detail Inset (Desktop & Tablet) */}
              <div className="hidden sm:block sm:absolute sm:-bottom-5 sm:left-0 sm:w-[195px] lg:w-[215px]">
                <div className="overflow-hidden rounded-[20px] border border-[#DCE6DE] bg-white p-1.5 shadow-[0_20px_45px_-14px_rgba(7,59,53,0.22)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px]">
                    <Image
                      src="/images/invisible-grills/close-up-grill.jpg"
                      alt="Close-up detail of vertical stainless steel invisible grill cables anchored cleanly into a balcony track"
                      fill
                      sizes="220px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
