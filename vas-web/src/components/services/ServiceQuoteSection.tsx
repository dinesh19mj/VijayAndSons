import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { ServiceOptionValue } from "@/types";

interface ServiceQuoteSectionProps {
  serviceOption: ServiceOptionValue;
  title?: string;
  description?: string;
}

export function ServiceQuoteSection({
  serviceOption,
  title = "Request a Customized Quotation",
  description = "Share your space details below. Our team will understand your requirements, arrange a site assessment, and provide a tailored quotation.",
}: ServiceQuoteSectionProps) {
  return (
    <section
      id="quote-form"
      className="bg-[#E4F0E9]/55 py-16 sm:py-20 border-t border-[#DCE6DE]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Free Quote Enquiry"
          title={title}
          description={description}
          align="center"
        />

        <div className="mt-10 rounded-[24px] border border-[#DCE6DE] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
          <EnquiryForm defaultService={serviceOption} />
        </div>
      </div>
    </section>
  );
}
