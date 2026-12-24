"use client";

import { MessageCircle } from "lucide-react";
import { PrimaryButton } from "@/components/common/Buttons";
import { getWhatsAppUrl } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import type { ServiceOptionValue } from "@/types";

interface FinalCTAProps {
  heading?: string;
  description?: string;
  defaultService?: ServiceOptionValue;
  whatsappMessage?: string;
}

export function FinalCTA({
  heading = "Looking for the Right Protection Solution?",
  description = "Tell us what you need. Our team will help you explore the right solution for your space.",
  defaultService,
  whatsappMessage,
}: FinalCTAProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#073B35] via-[#073B35] to-[#0D7565] py-16 text-white sm:py-20 lg:py-24">
      {/* Subtle Architectural Net Pattern */}
      <div
        className="pointer-events-none absolute inset-0 arch-net-pattern opacity-80"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#A5E849]/30 bg-white/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#A5E849]">
          Customized Site Assessment &amp; Quote
        </div>

        <h2 className="font-heading text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.12] text-white">
          {heading}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#E4F0E9]/85 sm:text-[17px]">
          {description}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
          <PrimaryButton
            type="button"
            size="lg"
            onClick={() => openQuoteModal(defaultService)}
          >
            Get a Free Quote
          </PrimaryButton>
          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] border border-white/30 bg-white/10 px-7 py-3.5 font-heading text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 sm:text-base"
          >
            <MessageCircle
              className="h-5 w-5 text-[#A5E849]"
              aria-hidden="true"
            />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
