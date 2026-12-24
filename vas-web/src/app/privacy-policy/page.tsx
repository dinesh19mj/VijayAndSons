import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { businessConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${businessConfig.name}. Learn how we handle customer enquiry details.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#073B35] pt-[108px] pb-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Privacy Policy" }]} theme="dark" />
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-[#F6F8F3] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#243631] sm:px-6 sm:text-base lg:px-8">
          <p>
            {businessConfig.name} respects your privacy and is committed to
            protecting the contact details you share when requesting a quotation
            or site assessment.
          </p>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#073B35]">
              Information We Collect
            </h2>
            <p className="mt-2 text-[#71817A]">
              When you submit an enquiry form, we collect the information you
              voluntarily provide—such as your name, mobile number, optional
              email address, installation location, property type, and service
              requirements.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#073B35]">
              How We Use Your Information
            </h2>
            <p className="mt-2 text-[#71817A]">
              Your details are used solely to respond to your enquiry, schedule
              a site assessment, prepare a customized quotation, and coordinate
              installation support. We do not sell your personal information to
              third parties.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#073B35]">
              Contact &amp; Data Requests
            </h2>
            <p className="mt-2 text-[#71817A]">
              If you would like to update or remove enquiry information you have
              shared with us, please reach out through our Contact page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
