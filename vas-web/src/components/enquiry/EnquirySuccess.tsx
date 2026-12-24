"use client";

import { CheckCircle2, MessageCircle, RotateCcw } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";

interface EnquirySuccessProps {
  referenceId?: string;
  serviceName: string;
  onReset: () => void;
  onClose?: () => void;
}

export function EnquirySuccess({
  referenceId,
  serviceName,
  onReset,
  onClose,
}: EnquirySuccessProps) {
  const waUrl = getWhatsAppUrl(
    `Hello Vijay and Sons, I just submitted an enquiry${
      referenceId ? ` (Ref: ${referenceId})` : ""
    } for ${serviceName}. Please share more details.`
  );

  return (
    <div className="rounded-[20px] border border-[#DCE6DE] bg-[#F6F8F3] p-6 text-center sm:p-8">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E4F0E9] text-[#0D7565]">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-heading text-2xl font-bold text-[#073B35]">
        Enquiry Received
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#71817A] sm:text-base">
        Thank you for reaching out to Vijay and Sons regarding{" "}
        <span className="font-semibold text-[#243631]">{serviceName}</span>. Our
        team will review your requirement and connect with you shortly.
      </p>

      {referenceId && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 text-xs font-semibold text-[#073B35]">
          Reference ID: <span className="text-[#0D7565]">{referenceId}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[12px] bg-[#0D7565] px-5 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#073B35]"
        >
          <MessageCircle className="h-4 w-4 text-[#A5E849]" aria-hidden="true" />
          Chat on WhatsApp
        </a>
        {onClose ? (
          <PrimaryButton type="button" onClick={onClose}>
            Done
          </PrimaryButton>
        ) : (
          <SecondaryButton type="button" variant="outline-dark" onClick={onReset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Submit Another Enquiry
          </SecondaryButton>
        )}
      </div>
    </div>
  );
}
