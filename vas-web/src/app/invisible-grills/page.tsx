import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  Home,
  Info,
  LayoutGrid,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from "lucide-react";
import { businessConfig } from "@/config/site";
import { galleryItems, getServiceBySlug } from "@/config/services";
import { DesktopInvisibleGrillsHero } from "@/components/services/DesktopInvisibleGrillsHero";
import { RelatedServices } from "@/components/services/RelatedServices";
import { InstallationProcess } from "@/components/home/InstallationProcess";
import { ImageGallery } from "@/components/common/ImageGallery";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { MobileServicePageView } from "@/components/services/MobileServicePageView";

const service = getServiceBySlug("invisible-grills")!;

export const metadata: Metadata = {
  title: "Invisible Grills for Balconies & Windows",
  description:
    "Modern invisible grill installations for apartment balconies, windows, and villas. Preserve open views with customized architectural protection from Vijay and Sons.",
  alternates: {
    canonical: "/invisible-grills",
  },
  openGraph: {
    title: "Modern Invisible Grills | Vijay and Sons",
    description: service.heroDescription,
    images: [{ url: service.image, width: 1200, height: 675 }],
  },
};

const featureBentoItems = [
  {
    icon: Eye,
    title: "Minimal Visual Obstruction",
    description:
      "Ultra-slim tensioned cables preserve panoramic city, garden, and courtyard views without bulky iron bars.",
  },
  {
    icon: Sparkles,
    title: "Modern Architectural Finish",
    description:
      "Clean anodized perimeter tracks align effortlessly with contemporary apartment and villa facades.",
  },
  {
    icon: ShieldCheck,
    title: "Everyday Family Protection",
    description:
      "Adds a dependable, neatly fitted protective barrier across elevated balconies, windows, and open passages.",
  },
  {
    icon: SlidersHorizontal,
    title: "Vertical or Horizontal Layout",
    description:
      "Choose vertical or horizontal cable alignment tailored to your balcony geometry and window proportions.",
  },
  {
    icon: Wrench,
    title: "Custom On-Site Measurements",
    description:
      "Every installation is measured on-site so framing fits straight balconies, curved ledges, and wide windows.",
  },
  {
    icon: Building2,
    title: "Apartments, Villas & More",
    description:
      "Ideal for high-rise flats, duplex staircases, independent homes, and open residential corridors.",
  },
];

const applicationIcons = [Building2, LayoutGrid, Home, Compass];

export default function InvisibleGrillsPage() {
  const igGallery = galleryItems.filter(
    (item) => item.categorySlug === "invisible-grills"
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Invisible Grills Installation",
      provider: { "@type": "Organization", name: businessConfig.name },
      description: service.heroDescription,
      serviceType: "Invisible Grills",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: businessConfig.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Invisible Grills",
          item: `${businessConfig.siteUrl}/invisible-grills`,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dedicated Native-App Mobile View (< 768px) — Completely Unchanged */}
      <div className="md:hidden">
        <MobileServicePageView slug="invisible-grills" />
      </div>

      {/* Redesigned Light-Theme Architectural Desktop View (>= 768px) */}
      <div className="hidden md:block">
        {/* 1. Light Interactive Editorial Hero */}
        <DesktopInvisibleGrillsHero whatsappMessage={service.whatsappMessage} />

        {/* 2. Understanding Invisible Grills — Editorial Split */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#E4F0E9] shadow-[var(--shadow-card)]">
                  <Image
                    src="/images/invisible-grills/window-grill.jpg"
                    alt="Modern apartment living room window with vertical invisible grill cables"
                    fill
                    sizes="28vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-[24px] bg-[#E4F0E9] shadow-[var(--shadow-card)]">
                  <Image
                    src="/images/invisible-grills/close-up-grill.jpg"
                    alt="Close-up architectural detail of invisible grill cables anchored in a track"
                    fill
                    sizes="28vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                  <span className="h-1.5 w-3.5 rounded-full bg-[#A5E849]" />
                  Understanding Invisible Grills
                </div>

                <h2 className="mt-4 font-heading text-[clamp(1.9rem,3.2vw,2.7rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#073B35]">
                  Open Views Without{" "}
                  <span className="text-[#0D7565]">Bulky Iron Bars.</span>
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[#71817A]">
                  Invisible grills are modern protection systems built with slim
                  tensioned cables mounted cleanly into perimeter tracks. Unlike
                  conventional metal grilles that visually enclose your rooms
                  and block natural light, invisible grills create an
                  unobtrusive barrier that preserves your outdoor view.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    "Keeps balconies & living rooms bright and airy",
                    "Matches modern residential facades & interiors",
                    "Custom-fitted to parapets, ceilings & windows",
                    "Installed cleanly with neat cable alignment",
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2.5 rounded-[14px] border border-[#DCE6DE] bg-[#F6F8F3]/70 p-3.5 text-sm font-medium text-[#073B35]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7565]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Unified Features & Customization Architectural Panel */}
        <section className="bg-[#F6F8F3] py-20 border-y border-[#DCE6DE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 shadow-2xs">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Features &amp; Customization
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Engineered for{" "}
                <span className="text-[#0D7565]">Modern Architecture</span>
              </h2>
              <p className="mt-3 text-base text-[#71817A]">
                Every invisible grill layout is measured and configured around
                your specific balcony or window architecture.
              </p>
            </div>

            <div className="mt-11 overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-white shadow-[0_24px_60px_-26px_rgba(7,59,53,0.14)]">
              <div className="grid grid-cols-1 divide-y divide-[#DCE6DE] md:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
                {featureBentoItems.map(
                  ({ icon: Icon, title, description }, idx) => (
                    <div
                      key={title}
                      className={`group p-7 transition-colors duration-200 hover:bg-[#F6F8F3]/75 ${
                        idx >= 3 ? "lg:border-t lg:border-[#DCE6DE]" : ""
                      } ${idx % 3 !== 0 ? "lg:border-l lg:border-[#DCE6DE]" : ""}`}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#E4F0E9] text-[#0D7565] transition-colors duration-200 group-hover:bg-[#073B35] group-hover:text-[#A5E849]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 font-heading text-lg font-extrabold text-[#073B35]">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#71817A]">
                        {description}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Suitable Applications — 4-Column Architectural Cards */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-4 py-1.5">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Suitable Applications
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Where Invisible Grills{" "}
                <span className="text-[#0D7565]">Work Best</span>
              </h2>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.applications.map((app, index) => {
                const Icon = applicationIcons[index % applicationIcons.length];
                return (
                  <div
                    key={app.title}
                    className="group rounded-[22px] border border-[#DCE6DE] bg-[#F6F8F3]/60 p-6 transition-all duration-250 hover:-translate-y-1 hover:border-[#0D7565]/40 hover:bg-white hover:shadow-[var(--shadow-elevated)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#073B35] text-[#A5E849]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-heading text-lg font-extrabold text-[#073B35]">
                      {app.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#71817A]">
                      {app.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. 4-Step Installation Process */}
        <InstallationProcess />

        {/* 6. Invisible Grill Gallery */}
        <section className="bg-white py-20 border-t border-[#DCE6DE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-4 py-1.5">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Visual Reference
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Invisible Grill <span className="text-[#0D7565]">Gallery</span>
              </h2>
              <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-[#71817A]">
                <Info
                  className="h-3.5 w-3.5 shrink-0 text-[#0D7565]"
                  aria-hidden="true"
                />
                <span>
                  Architectural demonstration visuals illustrating balcony and
                  window installation styles.
                </span>
              </p>
            </div>

            <div className="mt-10">
              <ImageGallery items={igGallery} showFilters={false} />
            </div>
          </div>
        </section>

        {/* 7. Side-by-Side FAQs + Quote Enquiry Section */}
        <section
          id="quote-form"
          className="bg-[#F6F8F3] py-20 border-t border-[#DCE6DE]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: FAQs */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                  <span className="h-1.5 w-3.5 rounded-full bg-[#A5E849]" />
                  Common Questions
                </div>
                <h2 className="mt-3.5 font-heading text-3xl font-extrabold leading-tight text-[#073B35]">
                  Frequently Asked{" "}
                  <span className="text-[#0D7565]">Questions</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#71817A]">
                  Quick answers about invisible grill installations, sizing, and
                  quotations.
                </p>

                <div className="mt-6 space-y-3">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-[18px] border border-[#DCE6DE] bg-white p-5 shadow-2xs"
                    >
                      <h3 className="font-heading text-sm font-extrabold text-[#073B35]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#71817A] sm:text-[13px]">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Elevated Quote Form Card */}
              <div className="lg:col-span-7">
                <div className="rounded-[26px] border border-[#DCE6DE] bg-white p-8 shadow-[0_24px_60px_-26px_rgba(7,59,53,0.16)] lg:p-10">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                    <span className="h-[2.5px] w-5 rounded-full bg-[#A5E849]" />
                    Free Quote Enquiry
                  </div>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#073B35] sm:text-3xl">
                    Get a Free Invisible Grills Quote
                  </h2>
                  <p className="mt-2 mb-7 text-sm text-[#71817A]">
                    Share your balcony or window details below. Our team will
                    arrange a site assessment and prepare a customized
                    quotation.
                  </p>
                  <EnquiryForm defaultService="Invisible Grills" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Related Protection Solutions */}
        <RelatedServices currentSlug="invisible-grills" />
      </div>
    </>
  );
}
