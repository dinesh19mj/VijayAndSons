import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Headset,
  Shield,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vijay and Sons—focused on quality materials, professional installation, customized invisible grills, sports nets, safety nets, and dependable customer support.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Quality Materials",
    shortDesc: "Durable systems for everyday use.",
    description:
      "We focus on durable, practical protection systems selected for everyday residential and facility use.",
  },
  {
    icon: Wrench,
    title: "Careful Installation",
    shortDesc: "Neat on-site measurement & fitting.",
    description:
      "Every installation is measured on-site and fitted neatly to complement your building architecture.",
  },
  {
    icon: Shield,
    title: "Tailored Solutions",
    shortDesc: "Customized for homes & sports spaces.",
    description:
      "From high-rise apartment balconies to school playgrounds and sports academies, each layout is customized.",
  },
  {
    icon: Headset,
    title: "Dependable Support",
    shortDesc: "Clear guidance from enquiry to finish.",
    description:
      "Clear communication from your first enquiry and site assessment through completed installation.",
  },
];

const spacesServed = [
  "Residential apartments & flats",
  "Independent houses & villas",
  "Schools & educational institutions",
  "Sports academies & playgrounds",
  "Commercial buildings",
  "Balconies, windows & terraces",
];

export default function AboutPage() {
  return (
    <>
      {/* Dedicated Light Native-App Mobile About View (< 768px) */}
      <div className="bg-[#F6F8F3] pt-[80px] pb-7 text-[#243631] md:hidden">
        <div className="mx-auto max-w-md px-4 space-y-3.5">
          {/* Compact Header */}
          <div className="pt-1">
            <h1 className="font-heading text-[22px] font-extrabold leading-tight text-[#073B35]">
              About <span className="text-[#0D7565]">Vijay &amp; Sons</span>
            </h1>
            <p className="mt-0.5 text-xs text-[#71817A]">
              Practical protection with a clean, modern appearance.
            </p>
          </div>

          {/* Visual Story Card */}
          <div className="overflow-hidden rounded-[22px] border border-[#DCE6DE] bg-white shadow-[0_10px_28px_-14px_rgba(7,59,53,0.16)]">
            <div className="relative aspect-[16/10] w-full bg-[#073B35]">
              <Image
                src="/images/applications/villa-terrace.jpg"
                alt="Modern residential terrace and balcony architecture with discreet protection"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052B26]/80 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3.5 right-3.5 font-heading text-sm font-bold text-white drop-shadow-xs">
                Protection That Blends Into Your Space
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs leading-relaxed text-[#71817A]">
                Vijay and Sons specializes in invisible grills, sports nets,
                safety nets, and cloth drying hanger systems—designed to protect
                modern homes, balconies, and sports facilities without
                compromising aesthetics.
              </p>
            </div>
          </div>

          {/* 2x2 Values Bento Grid */}
          <div className="grid grid-cols-2 gap-3">
            {values.map(({ icon: Icon, title, shortDesc }) => (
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
                  {shortDesc}
                </p>
              </div>
            ))}
          </div>

          {/* Who We Serve Compact Card */}
          <div className="rounded-[20px] border border-[#DCE6DE] bg-white p-4 shadow-[0_6px_16px_-12px_rgba(7,59,53,0.12)]">
            <h2 className="font-heading text-sm font-extrabold text-[#073B35]">
              Spaces We Serve
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {spacesServed.map((space) => (
                <span
                  key={space}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-3 py-1 text-[11px] font-semibold text-[#073B35]"
                >
                  <CheckCircle2
                    className="h-3 w-3 shrink-0 text-[#0D7565]"
                    aria-hidden="true"
                  />
                  <span>{space}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Compact Dark Forest CTA Card */}
          <div className="relative overflow-hidden rounded-[22px] bg-[#073B35] p-5 text-white shadow-[0_14px_30px_-14px_rgba(7,59,53,0.45)]">
            <div
              className="pointer-events-none absolute inset-0 arch-vertical-lines opacity-20"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5E849]">
                Start Your Project
              </span>
              <h2 className="mt-1 font-heading text-lg font-extrabold leading-snug text-white">
                Looking for the Right Protection Solution?
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E4F0E9]/80">
                Tell us about your space and our team will guide you with a
                customized quotation.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#A5E849] px-4 py-2 font-heading text-xs font-bold text-[#073B35] active:scale-[0.98]"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet Light-Theme About View (>= 768px) */}
      <div className="hidden md:block">
        <section className="relative overflow-hidden bg-[#F6F8F3] pt-[112px] pb-12 text-[#243631] border-b border-[#DCE6DE]">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(228,240,233,0.9),transparent_58%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                <span className="h-1.5 w-3.5 rounded-full bg-[#A5E849]" />
                About Vijay and Sons
              </div>
              <h1 className="mt-3.5 font-heading text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.1] text-[#073B35]">
                Practical Protection With a{" "}
                <span className="text-[#0D7565]">Clean, Modern Appearance.</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#71817A] sm:text-[17px]">
                Vijay and Sons specializes in invisible grills, sports nets,
                safety nets, and cloth drying hanger systems designed to protect
                modern spaces without compromising visual appeal.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="Who We Serve"
                  title="Built Around Real Spaces & Everyday Needs"
                />
                <p className="mt-4 text-base leading-relaxed text-[#243631]/85">
                  Whether you are protecting an apartment balcony with
                  low-visibility invisible grills, enclosing an outdoor sports
                  turf with perimeter netting, securing residential windows for
                  families and pets, or organizing a compact utility balcony
                  with a ceiling cloth drying hanger, we tailor every
                  installation to your space.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {spacesServed.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium text-[#073B35]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#0D7565]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[var(--shadow-elevated)]">
                  <Image
                    src="/images/applications/villa-terrace.jpg"
                    alt="Modern residential terrace and balcony architecture with discreet protection"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F6F8F3] py-16 sm:py-20 border-t border-[#DCE6DE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Our Focus"
              title="What Guides Every Installation"
              align="center"
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-[20px] border border-[#DCE6DE] bg-white p-6 shadow-[var(--shadow-card)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#E4F0E9] text-[#0D7565]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#073B35]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#71817A]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </div>
    </>
  );
}
