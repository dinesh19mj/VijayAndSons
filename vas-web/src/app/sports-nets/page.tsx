import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  Compass,
  Info,
  Layers,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Trophy,
  Wrench,
} from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/config/site";
import {
  galleryItems,
  getServiceBySlug,
  sportsNetCategories,
} from "@/config/services";
import { DesktopServiceHero } from "@/components/services/DesktopServiceHero";
import { RelatedServices } from "@/components/services/RelatedServices";
import { InstallationProcess } from "@/components/home/InstallationProcess";
import { ImageGallery } from "@/components/common/ImageGallery";
import { PrimaryButton } from "@/components/common/Buttons";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { MobileServicePageView } from "@/components/services/MobileServicePageView";

const service = getServiceBySlug("sports-nets")!;

export const metadata: Metadata = {
  title: "Sports Nets for Academies, Schools & Playgrounds",
  description:
    "Customized sports netting solutions for badminton courts, cricket practice lanes, football grounds, volleyball courts, schools, and sports academies by Vijay and Sons.",
  alternates: {
    canonical: "/sports-nets",
  },
  openGraph: {
    title: "Professional Sports Netting Solutions | Vijay and Sons",
    description: service.heroDescription,
    images: [{ url: service.image, width: 1200, height: 675 }],
  },
};

const sportsPhotos = [
  {
    src: "/images/sports-nets/sports-facility-hero.jpg",
    label: "Turf Perimeter",
    alt: "Outdoor multi-sport turf and sports academy enclosed by tall tensioned dark green protective netting",
  },
  {
    src: "/images/sports-nets/badminton-cricket.jpg",
    label: "Indoor Court",
    alt: "Indoor badminton and multi-sport training court with neatly tensioned protective netting",
  },
];

const sportsFeatureBento = [
  {
    icon: SlidersHorizontal,
    title: "Customized Court Dimensions",
    description:
      "Every arena has unique spans, heights, and anchoring surfaces—measured on-site for a tailored fit.",
  },
  {
    icon: Trophy,
    title: "Multi-Sport Compatibility",
    description:
      "Configured for cricket practice lanes, badminton halls, box football turfs, and volleyball courts.",
  },
  {
    icon: Building2,
    title: "Indoor & Outdoor Facilities",
    description:
      "Suitable for open turf grounds, rooftop arenas, indoor sports complexes, and institutional campuses.",
  },
  {
    icon: Layers,
    title: "Practice Lanes & Dividers",
    description:
      "Clean lane separation and court dividers that support multiple concurrent training sessions.",
  },
  {
    icon: ShieldCheck,
    title: "Perimeter Containment",
    description:
      "Helps keep balls within play zones and shield surrounding walkways, parking, and nearby windows.",
  },
  {
    icon: Wrench,
    title: "Professional On-Site Rigging",
    description:
      "Carefully tensioned netting installed by our team with tidy perimeter anchoring and dependable support.",
  },
];

export default function SportsNetsPage() {
  const sportsGallery = galleryItems.filter(
    (item) => item.categorySlug === "sports-nets"
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Sports Netting Solutions",
      provider: { "@type": "Organization", name: businessConfig.name },
      description: service.heroDescription,
      serviceType: "Sports Nets",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: businessConfig.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Sports Nets",
          item: `${businessConfig.siteUrl}/sports-nets`,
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
        <MobileServicePageView slug="sports-nets" />
      </div>

      {/* Redesigned Light-Theme Architectural Desktop View (>= 768px) */}
      <div className="hidden md:block">
        {/* 1. Light Interactive Editorial Hero */}
        <DesktopServiceHero
          eyebrow="Core Sports Specialty"
          headlineStart="Professional Sports Netting"
          headlineHighlight="for Every Game."
          description={service.heroDescription}
          highlights={["Custom Court Spans", "Indoor & Outdoor", "Clean Tensioning"]}
          photos={sportsPhotos}
          serviceOption="Sports Nets"
          whatsappMessage={service.whatsappMessage}
        />

        {/* 2. 8 Sports Netting Categories Grid */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-4 py-1.5">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Sports Applications
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Sports Netting{" "}
                <span className="text-[#0D7565]">Categories</span>
              </h2>
              <p className="mt-3 text-base text-[#71817A]">
                Tailored netting installations for individual courts, multi-lane
                practice arenas, school grounds, and commercial turf facilities.
              </p>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {sportsNetCategories.map((cat) => (
                <article
                  key={cat.title}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#DCE6DE] bg-[#F6F8F3]/50 shadow-[var(--shadow-card)] transition-all duration-250 hover:-translate-y-1 hover:border-[#0D7565]/40 hover:bg-white hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#073B35]">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      sizes="24vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-base font-extrabold text-[#073B35]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#71817A] sm:text-[13px]">
                      {cat.description}
                    </p>
                    <p className="mt-3 rounded-[9px] bg-[#E4F0E9]/70 px-2.5 py-1.5 text-[11px] font-medium text-[#073B35]">
                      Ideal for: {cat.applications}
                    </p>
                    <a
                      href="#quote-form"
                      className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#073B35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#0D7565]"
                    >
                      Enquire for This Net
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Institutional & Commercial Sports Facilities CTA Ribbon */}
        <section className="bg-[#F6F8F3] py-12 border-t border-[#DCE6DE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[26px] bg-[#073B35] p-8 text-white shadow-[0_24px_55px_-20px_rgba(7,59,53,0.45)] lg:p-10">
              <div
                className="pointer-events-none absolute inset-0 arch-vertical-lines opacity-20"
                aria-hidden="true"
              />
              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#A5E849]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    Institutional &amp; Commercial Sports Facilities
                  </div>
                  <h2 className="mt-2.5 font-heading text-2xl font-extrabold sm:text-3xl">
                    Planning a School Playground, Academy, or Turf Arena?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#E4F0E9]/85 sm:text-base">
                    We assess your court layout, pole spans, and overhead
                    coverage needs to prepare a customized netting quotation for
                    institutions and commercial sports venues.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <PrimaryButton href="#quote-form" size="lg">
                    Request Facility Quote
                  </PrimaryButton>
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-white/10 px-6 py-3 font-heading text-sm font-semibold text-white hover:bg-white/20"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#A5E849]"
                      aria-hidden="true"
                    />
                    WhatsApp Team
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Unified 6-Cell Architectural Features Panel */}
        <section className="bg-[#F6F8F3] pb-20 pt-8 border-b border-[#DCE6DE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 shadow-2xs">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Key Advantages
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Why Choose Our{" "}
                <span className="text-[#0D7565]">Sports Netting?</span>
              </h2>
            </div>

            <div className="mt-11 overflow-hidden rounded-[26px] border border-[#DCE6DE] bg-white shadow-[0_24px_60px_-26px_rgba(7,59,53,0.14)]">
              <div className="grid grid-cols-1 divide-y divide-[#DCE6DE] md:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
                {sportsFeatureBento.map(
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

        {/* 5. 4-Step Installation Process */}
        <InstallationProcess />

        {/* 6. Sports Facility Gallery */}
        <section className="bg-white py-20 border-t border-[#DCE6DE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-4 py-1.5">
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
                  Sports Facility Visuals
                </span>
                <span className="h-1.5 w-4 rounded-full bg-[#A5E849]" />
              </div>
              <h2 className="mt-4 font-heading text-[clamp(2rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
                Sports Netting <span className="text-[#0D7565]">Gallery</span>
              </h2>
              <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-[#71817A]">
                <Info
                  className="h-3.5 w-3.5 shrink-0 text-[#0D7565]"
                  aria-hidden="true"
                />
                <span>
                  Architectural demonstration visuals illustrating outdoor turf
                  and indoor court sports netting setups.
                </span>
              </p>
            </div>

            <div className="mt-10">
              <ImageGallery items={sportsGallery} showFilters={false} />
            </div>
          </div>
        </section>

        {/* 7. Side-by-Side FAQs + Quote Enquiry Form */}
        <section
          id="quote-form"
          className="bg-[#F6F8F3] py-20 border-t border-[#DCE6DE]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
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
                  Quick answers about court spans, indoor/outdoor netting, and
                  institutional quotations.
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

              <div className="lg:col-span-7">
                <div className="rounded-[26px] border border-[#DCE6DE] bg-white p-8 shadow-[0_24px_60px_-26px_rgba(7,59,53,0.16)] lg:p-10">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                    <span className="h-[2.5px] w-5 rounded-full bg-[#A5E849]" />
                    Free Quote Enquiry
                  </div>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#073B35] sm:text-3xl">
                    Request a Sports Netting Quotation
                  </h2>
                  <p className="mt-2 mb-7 text-sm text-[#71817A]">
                    Share your court or turf dimensions below. Our team will
                    assess the site and share a customized quotation.
                  </p>
                  <EnquiryForm defaultService="Sports Nets" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Related Solutions */}
        <RelatedServices currentSlug="sports-nets" />
      </div>
    </>
  );
}
