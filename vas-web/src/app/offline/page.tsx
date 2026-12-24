import type { Metadata } from "next";
import Link from "next/link";
import { Phone, RefreshCw, WifiOff } from "lucide-react";
import { businessConfig, getPhoneHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Offline",
  description: "You are currently offline.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <section className="flex min-h-[82vh] items-center justify-center bg-[#073B35] px-4 pt-24 pb-16 text-white">
      <div className="w-full max-w-lg rounded-[24px] border border-white/15 bg-[#062E29] p-8 text-center shadow-2xl sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-[#A5E849]">
          <WifiOff className="h-8 w-8" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-heading text-2xl font-bold sm:text-3xl">
          You&apos;re Currently Offline
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#E4F0E9]/80 sm:text-base">
          It looks like your internet connection is unavailable. You can still
          browse previously visited pages or reconnect to submit a quote
          enquiry.
        </p>

        {businessConfig.contact.phone && (
          <div className="mt-6 rounded-[14px] border border-white/12 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-wider text-[#A5E849]">
              Need Immediate Assistance?
            </p>
            <a
              href={getPhoneHref()}
              className="mt-1 inline-flex items-center gap-2 font-heading text-base font-bold text-white"
            >
              <Phone className="h-4 w-4 text-[#A5E849]" aria-hidden="true" />
              {businessConfig.contact.phone}
            </a>
          </div>
        )}

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[12px] bg-[#A5E849] px-5 py-2.5 font-heading text-sm font-semibold text-[#073B35] hover:bg-[#96DC37]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
