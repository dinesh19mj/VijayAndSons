import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { footerQuickLinks, footerServiceLinks } from "@/config/navigation";
import {
  businessConfig,
  getFormattedAddress,
  getPhoneHref,
  getWhatsAppUrl,
} from "@/config/site";

export function Footer() {
  const formattedAddress = getFormattedAddress();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#062E29] text-white">
      {/* Compact Mobile-Only Footer (< 768px) */}
      <div className="mx-auto max-w-md px-5 pt-8 pb-28 text-center md:hidden">
        <div className="flex justify-center">
          <BrandLogo variant="light" />
        </div>

        <p className="mt-2.5 text-xs text-[#E4F0E9]/70">
          Invisible Grills &bull; Sports Nets &bull; Safety Solutions
        </p>

        {/* Compact Direct Contact Row */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[11px] bg-[#0D7565] px-3 py-2 font-heading text-xs font-semibold text-white"
          >
            <MessageCircle
              className="h-4 w-4 text-[#A5E849]"
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>

          <a
            href={getPhoneHref()}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[11px] border border-white/15 bg-white/8 px-3 py-2 font-heading text-xs font-semibold text-white"
          >
            <Phone className="h-4 w-4 text-[#A5E849]" aria-hidden="true" />
            <span>{businessConfig.contact.phone ? "Call Now" : "Contact"}</span>
          </a>
        </div>

        {/* Minimal Single-Row Links */}
        <nav
          aria-label="Footer links"
          className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#E4F0E9]/75"
        >
          <Link href="/about" className="hover:text-[#A5E849]">
            About
          </Link>
          <Link href="/projects" className="hover:text-[#A5E849]">
            Projects
          </Link>
          <Link href="/contact" className="hover:text-[#A5E849]">
            Contact
          </Link>
          <Link href="/privacy-policy" className="hover:text-[#A5E849]">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-[#A5E849]">
            Terms
          </Link>
        </nav>

        <p className="mt-4 text-[11px] text-[#E4F0E9]/55">
          &copy; {currentYear} {businessConfig.name}. All rights reserved.
        </p>
      </div>

      {/* Desktop & Tablet Multi-Column Footer (>= 768px) — Unchanged */}
      <div className="mx-auto hidden max-w-7xl px-4 py-14 sm:px-6 md:block lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-[#E4F0E9]/75">
              Quality invisible grills, sports nets and safety solutions for
              modern homes and commercial spaces.
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#A5E849]/35 bg-[#073B35] px-4 py-2 text-xs font-semibold text-[#A5E849] transition-colors hover:bg-[#0D7565] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#A5E849]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E4F0E9]/80 transition-colors hover:text-[#A5E849]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#A5E849]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E4F0E9]/80 transition-colors hover:text-[#A5E849]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#A5E849]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#E4F0E9]/80">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A5E849]"
                  aria-hidden="true"
                />
                {businessConfig.contact.phone ? (
                  <a
                    href={getPhoneHref()}
                    className="transition-colors hover:text-[#A5E849]"
                  >
                    {businessConfig.contact.phone}
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-[#A5E849]"
                  >
                    Phone available on enquiry
                  </Link>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A5E849]"
                  aria-hidden="true"
                />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#A5E849]"
                >
                  {businessConfig.contact.whatsapp || "WhatsApp Enquiry Desk"}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A5E849]"
                  aria-hidden="true"
                />
                {businessConfig.contact.email ? (
                  <a
                    href={`mailto:${businessConfig.contact.email}`}
                    className="transition-colors hover:text-[#A5E849]"
                  >
                    {businessConfig.contact.email}
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-[#A5E849]"
                  >
                    Send an enquiry online
                  </Link>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A5E849]"
                  aria-hidden="true"
                />
                <span>
                  {formattedAddress || "Service location details configurable"}
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A5E849]"
                  aria-hidden="true"
                />
                <span>
                  {businessConfig.contact.workingHours ||
                    "Working hours configurable"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#E4F0E9]/65 sm:flex-row">
          <p>
            &copy; {currentYear} {businessConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#A5E849]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#A5E849]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
