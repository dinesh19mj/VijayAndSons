import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { businessConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for using the ${businessConfig.name} website and enquiry services.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-[#073B35] pt-[108px] pb-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Terms & Conditions" }]} theme="dark" />
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Terms &amp; Conditions
          </h1>
        </div>
      </section>

      <section className="bg-[#F6F8F3] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#243631] sm:px-6 sm:text-base lg:px-8">
          <p>
            By accessing and using this website of {businessConfig.name}, you
            agree to the following general terms.
          </p>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#073B35]">
              Service Information &amp; Quotations
            </h2>
            <p className="mt-2 text-[#71817A]">
              This website provides general information about invisible grills,
              sports nets, safety nets, and cloth drying hanger installations.
              Final pricing, installation scope, and schedules are determined
              only after a site assessment and formal customized quotation.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#073B35]">
              Visual References
            </h2>
            <p className="mt-2 text-[#71817A]">
              Demonstration images on this website are provided to illustrate
              installation concepts and styles. Actual installations are tailored
              to each site&apos;s architecture and structural surfaces.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#073B35]">
              Enquiry Submissions
            </h2>
            <p className="mt-2 text-[#71817A]">
              Submitting an enquiry form or initiating a WhatsApp message does
              not constitute a binding service contract until mutually confirmed
              following site evaluation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
