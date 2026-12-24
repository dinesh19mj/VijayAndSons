import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/config/services";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { ServiceSlug } from "@/types";

interface RelatedServicesProps {
  currentSlug: ServiceSlug;
}

export function RelatedServices({ currentSlug }: RelatedServicesProps) {
  const related = servicesData.filter((s) => s.slug !== currentSlug);

  return (
    <section className="bg-[#F6F8F3] py-16 sm:py-20 border-t border-[#DCE6DE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore More"
          title="Related Protection Solutions"
        />

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {related.map((service) => (
            <article
              key={service.slug}
              className="group overflow-hidden rounded-[20px] border border-[#DCE6DE] bg-white shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E4F0E9]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-[#073B35]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#71817A] sm:text-sm">
                  {service.description}
                </p>
                <Link
                  href={`/${service.slug}`}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 font-heading text-sm font-semibold text-[#0D7565] hover:text-[#073B35]"
                >
                  {service.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
