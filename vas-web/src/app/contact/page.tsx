import type { Metadata } from "next";
import { CalendarCheck, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  businessConfig,
  getFormattedAddress,
  getPhoneHref,
  getWhatsAppUrl,
} from "@/config/site";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us & Free Quote Enquiry",
  description:
    "Contact Vijay and Sons for invisible grills, sports nets, safety nets, and cloth drying hanger quotations. Reach us via our enquiry form or WhatsApp.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const formattedAddress = getFormattedAddress();

  return (
    <>
      {/* Dedicated Light Native-App Mobile Contact View (< 768px) */}
      <div className="bg-[#F6F8F3] pt-[80px] pb-7 text-[#243631] md:hidden">
        <div className="mx-auto max-w-md px-4 space-y-3.5">
          {/* Compact Light Header */}
          <div className="pt-1">
            <h1 className="font-heading text-[22px] font-extrabold leading-tight text-[#073B35]">
              Get a <span className="text-[#0D7565]">Free Quote</span>
            </h1>
            <p className="mt-0.5 text-xs text-[#71817A]">
              Share your requirement or reach us directly on WhatsApp.
            </p>
          </div>

          {/* 3 Sleek Light-Theme Action Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <a
              href={getPhoneHref()}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-[13px] bg-[#073B35] px-2.5 py-2.5 font-heading text-[11.5px] font-bold text-white shadow-[0_8px_20px_-10px_rgba(7,59,53,0.35)] transition-transform active:scale-[0.98]"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-[#A5E849]"
                aria-hidden="true"
              />
              <span>Call Now</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-[13px] bg-[#A5E849] px-2.5 py-2.5 font-heading text-[11.5px] font-bold text-[#073B35] shadow-[0_8px_20px_-10px_rgba(7,59,53,0.28)] transition-transform active:scale-[0.98]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href="#mobile-enquiry-form"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-[13px] border border-[#DCE6DE] bg-white px-2.5 py-2.5 font-heading text-[11.5px] font-bold text-[#073B35] shadow-[0_6px_16px_-10px_rgba(7,59,53,0.12)] transition-transform active:scale-[0.98]"
            >
              <CalendarCheck
                className="h-3.5 w-3.5 shrink-0 text-[#0D7565]"
                aria-hidden="true"
              />
              <span>Book Visit</span>
            </a>
          </div>

          {/* Primary Quote Form Card */}
          <div
            id="mobile-enquiry-form"
            className="rounded-[22px] border border-[#DCE6DE] bg-white p-4 shadow-[0_10px_26px_-14px_rgba(7,59,53,0.14)]"
          >
            <h2 className="font-heading text-base font-extrabold text-[#073B35]">
              Send Your Requirement
            </h2>
            <p className="mt-0.5 mb-4 text-xs text-[#71817A]">
              Fill in your space details for a customized quotation.
            </p>
            <EnquiryForm compact />
          </div>

          {/* Compact Business Details Card */}
          <div className="overflow-hidden rounded-[20px] border border-[#DCE6DE] bg-white divide-y divide-[#DCE6DE]/60 shadow-[0_6px_18px_-12px_rgba(7,59,53,0.12)]">
            {businessConfig.contact.email && (
              <a
                href={`mailto:${businessConfig.contact.email}`}
                className="flex items-center gap-3 p-3.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E4F0E9] text-[#0D7565]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#71817A]">
                    Email
                  </p>
                  <p className="truncate text-xs font-semibold text-[#073B35]">
                    {businessConfig.contact.email}
                  </p>
                </div>
              </a>
            )}

            <div className="flex items-center gap-3 p-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E4F0E9] text-[#0D7565]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#71817A]">
                  Service Area
                </p>
                <p className="text-xs font-semibold text-[#073B35]">
                  {formattedAddress || "Configurable via business settings"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E4F0E9] text-[#0D7565]">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#71817A]">
                  Working Hours
                </p>
                <p className="text-xs font-semibold text-[#073B35]">
                  {businessConfig.contact.workingHours ||
                    "Configurable via business settings"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet Contact View (>= 768px) */}
      <div className="hidden md:block">
        <section className="relative overflow-hidden bg-[#F6F8F3] pt-[112px] pb-12 text-[#243631] border-b border-[#DCE6DE]">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(228,240,233,0.9),transparent_58%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: "Contact Us" }]} theme="light" />
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
                <span className="h-1.5 w-3.5 rounded-full bg-[#A5E849]" />
                Get In Touch
              </div>
              <h1 className="mt-3.5 font-heading text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.1] text-[#073B35]">
                Request a Free Quote or{" "}
                <span className="text-[#0D7565]">Site Assessment</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#71817A]">
                Share your requirements below and our team will get in touch to
                help you choose the right protection solution for your space.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Contact Details Panel */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-[24px] bg-[#073B35] p-6 text-white sm:p-8">
                  <h2 className="font-heading text-xl font-bold">
                    Direct Contact Channels
                  </h2>
                  <p className="mt-2 text-sm text-[#E4F0E9]/80">
                    Connect with Vijay and Sons directly on WhatsApp or submit
                    the quote form for a tailored response.
                  </p>

                  <ul className="mt-6 space-y-4 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#A5E849]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#A5E849]">
                          Phone
                        </p>
                        {businessConfig.contact.phone ? (
                          <a
                            href={getPhoneHref()}
                            className="mt-0.5 block font-medium text-white hover:text-[#A5E849]"
                          >
                            {businessConfig.contact.phone}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-[#E4F0E9]/80">
                            Configurable via business environment settings
                          </p>
                        )}
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#A5E849]">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#A5E849]">
                          WhatsApp
                        </p>
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-block font-medium text-white underline decoration-[#A5E849]/60 underline-offset-4 hover:text-[#A5E849]"
                        >
                          {businessConfig.contact.whatsapp ||
                            "Start a WhatsApp Conversation"}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#A5E849]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#A5E849]">
                          Email
                        </p>
                        {businessConfig.contact.email ? (
                          <a
                            href={`mailto:${businessConfig.contact.email}`}
                            className="mt-0.5 block font-medium text-white hover:text-[#A5E849]"
                          >
                            {businessConfig.contact.email}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-[#E4F0E9]/80">
                            Configurable via business environment settings
                          </p>
                        )}
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#A5E849]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#A5E849]">
                          Address
                        </p>
                        <p className="mt-0.5 text-[#E4F0E9]/85">
                          {formattedAddress ||
                            "Business address configurable via environment settings"}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#A5E849]">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#A5E849]">
                          Working Hours
                        </p>
                        <p className="mt-0.5 text-[#E4F0E9]/85">
                          {businessConfig.contact.workingHours ||
                            "Working hours configurable via environment settings"}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Enquiry Form Panel */}
              <div className="lg:col-span-7">
                <div className="rounded-[24px] border border-[#DCE6DE] bg-[#F6F8F3]/50 p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
                  <h2 className="font-heading text-2xl font-bold text-[#073B35]">
                    Send Us Your Requirement
                  </h2>
                  <p className="mt-1.5 mb-6 text-sm text-[#71817A]">
                    Fill in the details below and choose your preferred contact
                    method.
                  </p>
                  <EnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
