import type { Metadata } from "next";
import {
  Building2,
  Compass,
  Home,
  LayoutGrid,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from "lucide-react";
import { businessConfig } from "@/config/site";
import { getServiceBySlug } from "@/config/services";
import { DesktopServiceHero } from "@/components/services/DesktopServiceHero";
import { RelatedServices } from "@/components/services/RelatedServices";
import { InstallationProcess } from "@/components/home/InstallationProcess";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { MobileServicePageView } from "@/components/services/MobileServicePageView";

const service = getServiceBySlug("safety-nets")!;

export const metadata: Metadata = {
  title: "Balcony & Residential Safety Nets",
  description:
    "Practical balcony safety nets, window safety nets, children and pet protection nets, and open-area safety solutions installed by Vijay and Sons.",
  alternates: {
    canonical: "/safety-nets",
  },
  openGraph: {
    title: "Safety Nets | Vijay and Sons",
    description: service.heroDescription,
    images: [{ url: service.image, width: 1200, height: 675 }],
  },
};

const safetyPhotos = [
  {
    src: "/images/safety-nets/balcony-safety-net.jpg",
    label: "Balcony Net",
    alt: "Modern sunlit apartment balcony neatly fitted with a clean, taut residential safety net",
  },
  {
    src: "/images/invisible-grills/window-grill.jpg",
    label: "Window Area",
    alt: "Bright modern apartment window opening protected cleanly",
  },
  {
    src: "/images/applications/villa-terrace.jpg",
    label: "Open Terrace",
    alt: "Contemporary villa terrace and open residential elevation",
  },
];

const safetyFeatureBento = [
  {
    icon: ShieldCheck,
    title: "Balcony & Window Coverage",
    description:
      "Full-height protection installed neatly from parapet to ceiling overhang for elevated apartments.",
  },
  {
    icon: Home,
    title: "Children & Pet Friendly",
    description:
      "Helps create a more secure balcony and window environment for families with children and pets.",
  },
  {
    icon: Sparkles,
    title: "Clean, Taut Anchoring",
    description:
      "Evenly tensioned installation designed to sit neatly along your balcony frame without clutter.",
  },
  {
    icon: Building2,
    title: "Open Terraces & Ducts",
    description:
      "Practical safety coverage for building ventilation shafts, service ducts, stairwells, and corridors.",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom Site Sizing",
    description:
      "Measured on-site to match straight, L-shaped, or wide residential and commercial openings.",
  },
  {
    icon: Wrench,
    title: "Dependable Installation",
    description:
      "Careful fitting and responsive customer support from initial enquiry through finished setup.",
  },
];

const appIcons = [Building2, LayoutGrid, Home, Compass];

export default function SafetyNetsPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Safety Nets Installation",
      provider: { "@type": "Organization", name: businessConfig.name },
      description: service.heroDescription,
      serviceType: "Safety Nets",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: businessConfig.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Safety Nets",
          item: `${businessConfig.siteUrl}/safety-nets`,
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
        <MobileServicePageView slug="safety-nets" />
      </div>

      {/* Redesigned Light-Theme Architectural Desktop View (>= 768px) */}
      <div className="hidden md:block">
        {/* 1. Light Interactive Editorial Hero */}
        <DesktopServiceHero
          eyebrow="Residential & Commercial Safety"
          headlineStart="Everyday Protection for"
          headlineHighlight="the Spaces That Matter."
          description={service.heroDescription}
          highlights={["Family & Pet Friendly", "Neat Taut Finish", "Custom Fitted"]}
          photos={safetyPhotos}
          serviceOption="Safety Nets"
          whatsappMessage={service.whatsappMessage}
        />

        {/* 2. Unified 6-Cell Architectural Features Panel */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-4 py-1.5">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Key Features &amp; Benefits
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Practical Everyday{" "}
                <span className="text-[#0D7565]">Safety Solutions</span>
              </h2>
              <p className="mt-3 text-base text-[#71817A]">
                Cleanly installed safety netting tailored for apartment
                balconies, windows, open terraces, and commercial spaces.
              </p>
            </div>

            <div className="mt-11 overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-white shadow-[0_24px_60px_-26px_rgba(7,59,53,0.14)]">
              <div className="grid grid-cols-1 divide-y divide-[#DCE6DE] md:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
                {safetyFeatureBento.map(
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

        {/* 3. Suitable Applications — 4-Column Architectural Cards */}
        <section className="bg-[#F6F8F3] py-20 border-t border-[#DCE6DE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 shadow-2xs">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Suitable Applications
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Safety Net{" "}
                <span className="text-[#0D7565]">Applications</span>
              </h2>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.applications.map((app, index) => {
                const Icon = appIcons[index % appIcons.length];
                return (
                  <div
                    key={app.title}
                    className="group rounded-[22px] border border-[#DCE6DE] bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-250 hover:-translate-y-1 hover:border-[#0D7565]/40 hover:shadow-[var(--shadow-elevated)]"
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

        {/* 4. 4-Step Installation Process */}
        <InstallationProcess />

        {/* 5. Side-by-Side FAQs + Quote Enquiry Form */}
        <section
          id="quote-form"
          className="bg-white py-20 border-t border-[#DCE6DE]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                  <span className="h-1.5 w-3.5 rounded-full bg-[#A5E849]" />
                  Common Questions
                </div>
                <h2 className="mt-3.5 font-heading text-3xl font-extrabold leading-tight text-[#073B35]">
                  Frequently Asked{" "}
                  <span className="text-[#0D7565]">Questions</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#71817A]">
                  Quick answers about residential balcony, window, and open-area
                  safety nets.
                </p>

                <div className="mt-6 space-y-3">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-[18px] border border-[#DCE6DE] bg-[#F6F8F3]/60 p-5"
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

              <div className="lg:col-span-7">
                <div className="rounded-[26px] border border-[#DCE6DE] bg-[#F6F8F3]/50 p-8 shadow-[0_24px_60px_-26px_rgba(7,59,53,0.14)] lg:p-10">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                    <span className="h-[2.5px] w-5 rounded-full bg-[#A5E849]" />
                    Free Quote Enquiry
                  </div>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#073B35] sm:text-3xl">
                    Get a Safety Net Installation Quote
                  </h2>
                  <p className="mt-2 mb-7 text-sm text-[#71817A]">
                    Share your balcony, window, or duct details below for a
                    customized site assessment and quotation.
                  </p>
                  <EnquiryForm defaultService="Safety Nets" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Related Protection Solutions */}
        <RelatedServices currentSlug="safety-nets" />
      </div>
    </>
  );
}
