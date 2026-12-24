"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { PrimaryButton } from "@/components/common/Buttons";
import { getWhatsAppUrl } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import type { ServiceOptionValue } from "@/types";

interface ServiceHeroProps {
  eyebrow: string;
  breadcrumbLabel: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  serviceOption: ServiceOptionValue;
  whatsappMessage: string;
}

export function ServiceHero({
  eyebrow,
  breadcrumbLabel,
  headline,
  description,
  image,
  imageAlt,
  serviceOption,
  whatsappMessage,
}: ServiceHeroProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <>
      {/* Dedicated Light App-Style Mobile Hero (< 768px) */}
      <section className="bg-[#F6F8F3] pt-[86px] pb-6 text-[#243631] md:hidden">
        <div className="mx-auto max-w-md px-4">
          <Breadcrumb
            items={[{ label: breadcrumbLabel }]}
            theme="light"
            className="mb-3"
          />

          {/* Full-Bleed Rounded Architectural Image Card */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#073B35] shadow-[0_14px_34px_-14px_rgba(7,59,53,0.35)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052B26]/88 via-[#052B26]/25 to-transparent" />

            <div className="absolute inset-x-4 bottom-4">
              <span className="inline-block rounded-full bg-[#073B35]/80 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#A5E849] backdrop-blur-sm">
                {eyebrow}
              </span>
              <h1 className="mt-1.5 font-heading text-[21px] font-extrabold leading-[1.16] text-white drop-shadow-xs">
                {headline}
              </h1>
            </div>
          </div>

          {/* Crisp Light Summary & Action Card */}
          <div className="mt-3.5 rounded-[20px] border border-[#DCE6DE] bg-white p-4 shadow-[0_8px_22px_-12px_rgba(7,59,53,0.14)]">
            <p className="text-xs leading-relaxed text-[#71817A]">
              {description}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => openQuoteModal(serviceOption)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-[11px] bg-[#A5E849] px-3 py-2 font-heading text-xs font-bold text-[#073B35] shadow-xs active:scale-[0.98] cursor-pointer"
              >
                Get Free Quote
              </button>
              <a
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[11px] bg-[#073B35] px-3 py-2 font-heading text-xs font-semibold text-white active:scale-[0.98]"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#A5E849]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Desktop & Tablet Service Hero (>= 768px) — Unchanged */}
      <section className="relative hidden overflow-hidden bg-[#073B35] pt-[102px] pb-14 text-white md:block lg:pt-[118px] lg:pb-20">
        <div
          className="pointer-events-none absolute inset-0 arch-vertical-lines opacity-30"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: breadcrumbLabel }]} theme="dark" />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A5E849]/30 bg-white/8 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A5E849]">
                {eyebrow}
              </div>

              <h1 className="mt-4 font-heading text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.1] text-white">
                {headline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E4F0E9]/85 sm:text-[17px]">
                {description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton
                  type="button"
                  size="lg"
                  onClick={() => openQuoteModal(serviceOption)}
                >
                  Get a Free Quote
                </PrimaryButton>
                <a
                  href={getWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] border border-white/30 bg-white/10 px-6 py-3.5 font-heading text-[15px] font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  <MessageCircle
                    className="h-5 w-5 text-[#A5E849]"
                    aria-hidden="true"
                  />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-white/15 bg-[#062E29] shadow-2xl">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
