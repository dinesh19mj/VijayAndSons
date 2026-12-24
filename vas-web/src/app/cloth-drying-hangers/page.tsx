import type { Metadata } from "next";
import {
  Building2,
  Home,
  Layers,
  Shirt,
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

const service = getServiceBySlug("cloth-drying-hangers")!;

export const metadata: Metadata = {
  title: "Ceiling Cloth Drying Hanger Systems",
  description:
    "Space-saving ceiling-mounted cloth drying hangers for modern apartment balconies and utility areas. Professional installation by Vijay and Sons.",
  alternates: {
    canonical: "/cloth-drying-hangers",
  },
  openGraph: {
    title: "Cloth Drying Hangers | Vijay and Sons",
    description: service.heroDescription,
    images: [{ url: service.image, width: 1200, height: 675 }],
  },
};

const hangerPhotos = [
  {
    src: "/images/cloth-drying/balcony-drying-hanger.jpg",
    label: "Ceiling Pulley",
    alt: "Contemporary apartment utility balcony with a ceiling-mounted pulley cloth drying hanger system",
  },
  {
    src: "/images/safety-nets/balcony-safety-net.jpg",
    label: "Open Balcony",
    alt: "Clean sunlit residential balcony kept clutter-free",
  },
];

const hangerFeatureBento = [
  {
    icon: Sparkles,
    title: "Zero Floor Space Used",
    description:
      "Mounts neatly overhead so your balcony walkway stays open for seating, plants, and everyday movement.",
  },
  {
    icon: SlidersHorizontal,
    title: "Individual Rod Control",
    description:
      "Lower one rod at a time to hang laundry comfortably, then raise it smoothly toward the ceiling.",
  },
  {
    icon: Shirt,
    title: "Organized Daily Laundry",
    description:
      "Parallel drying rods keep garments neatly separated for faster airflow and tidy balcony aesthetics.",
  },
  {
    icon: Layers,
    title: "Compact & Wide Layouts",
    description:
      "Available in custom rod lengths tailored for narrow utility balconies or spacious main balconies.",
  },
  {
    icon: Home,
    title: "Neat Wall-Cleat Anchoring",
    description:
      "Cords secure cleanly to a compact wall cleat for effortless daily operation.",
  },
  {
    icon: Wrench,
    title: "Clean Ceiling Installation",
    description:
      "Measured and fitted cleanly on-site by our installation team with reliable customer support.",
  },
];

const appIcons = [Building2, Home, Layers];

export default function ClothDryingHangersPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Cloth Drying Hanger Installation",
      provider: { "@type": "Organization", name: businessConfig.name },
      description: service.heroDescription,
      serviceType: "Cloth Drying Hangers",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: businessConfig.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cloth Drying Hangers",
          item: `${businessConfig.siteUrl}/cloth-drying-hangers`,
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
        <MobileServicePageView slug="cloth-drying-hangers" />
      </div>

      {/* Redesigned Light-Theme Architectural Desktop View (>= 768px) */}
      <div className="hidden md:block">
        {/* 1. Light Interactive Editorial Hero */}
        <DesktopServiceHero
          eyebrow="Modern Home Utility"
          headlineStart="Smarter Drying Solutions"
          headlineHighlight="for Modern Homes."
          description={service.heroDescription}
          highlights={["Ceiling-Mounted", "Floor-Free Balcony", "Custom Rod Lengths"]}
          photos={hangerPhotos}
          serviceOption="Cloth Drying Hangers"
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
                Organized, Clutter-Free{" "}
                <span className="text-[#0D7565]">Laundry Spaces</span>
              </h2>
              <p className="mt-3 text-base text-[#71817A]">
                Make everyday drying effortless while keeping your balcony floor
                open and usable.
              </p>
            </div>

            <div className="mt-11 overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-white shadow-[0_24px_60px_-26px_rgba(7,59,53,0.14)]">
              <div className="grid grid-cols-1 divide-y divide-[#DCE6DE] md:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
                {hangerFeatureBento.map(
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

        {/* 3. Suitable Applications — 3-Column Architectural Cards */}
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
                Where Drying Hangers{" "}
                <span className="text-[#0D7565]">Fit Best</span>
              </h2>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-3">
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
                  Quick answers about ceiling-mounted pulley systems and balcony
                  sizing.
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
                    Request a Cloth Drying Hanger Quote
                  </h2>
                  <p className="mt-2 mb-7 text-sm text-[#71817A]">
                    Share your balcony size or ceiling details below for a
                    tailored installation quote.
                  </p>
                  <EnquiryForm defaultService="Cloth Drying Hangers" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Related Protection Solutions */}
        <RelatedServices currentSlug="cloth-drying-hangers" />
      </div>
    </>
  );
}
