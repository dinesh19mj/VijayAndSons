"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { PrimaryButton } from "@/components/common/Buttons";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { businessConfig, getPhoneHref } from "@/config/site";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openQuoteModal } = useQuoteModal();

  const isLightPage =
    pathname === "/" ||
    pathname === "/projects" ||
    pathname === "/contact" ||
    pathname === "/about" ||
    pathname === "/invisible-grills" ||
    pathname === "/sports-nets" ||
    pathname === "/safety-nets" ||
    pathname === "/cloth-drying-hangers";
  const isHomeLightHero = isLightPage;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isHomeLightHero
            ? scrolled
              ? "bg-white/95 shadow-sm backdrop-blur-md border-b border-[#DCE6DE]"
              : "bg-[#F6F8F3]/80 backdrop-blur-md"
            : isLightPage
              ? scrolled
                ? "bg-white/95 shadow-sm backdrop-blur-md border-b border-[#DCE6DE] md:bg-[#073B35]/96 md:shadow-md md:border-white/10"
                : "bg-[#F6F8F3]/85 backdrop-blur-md md:bg-gradient-to-b md:from-[#062E29]/85 md:via-[#073B35]/45 md:to-transparent"
              : scrolled
                ? "bg-[#073B35]/96 shadow-md backdrop-blur-md border-b border-white/10"
                : "bg-gradient-to-b from-[#062E29]/85 via-[#073B35]/45 to-transparent"
        )}
      >
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-4 sm:h-[84px] sm:px-6 lg:px-8">
          <div className="md:hidden">
            <BrandLogo variant={isLightPage ? "dark" : "light"} />
          </div>
          <div className="hidden md:block">
            <BrandLogo variant={isHomeLightHero ? "dark" : "light"} />
          </div>

          <DesktopNavigation isLightSurface={isHomeLightHero} />

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-3">
            <PrimaryButton
              type="button"
              size="sm"
              onClick={() => openQuoteModal()}
            >
              Get Free Quote
            </PrimaryButton>
          </div>

          {/* Mobile & Tablet Compact Actions */}
          <div className="flex items-center gap-2 xl:hidden">
            {businessConfig.contact.phone && (
              <a
                href={getPhoneHref()}
                aria-label="Call Vijay and Sons"
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-[10px] border transition-colors",
                  isLightPage
                    ? "border-[#DCE6DE] bg-white text-[#0D7565] hover:bg-[#E4F0E9] md:border-white/15 md:bg-white/10 md:text-white"
                    : "border-white/15 bg-white/10 text-white hover:bg-white/20"
                )}
              >
                <Phone
                  className={cn(
                    "h-5 w-5",
                    isLightPage
                      ? "text-[#0D7565] md:text-[#A5E849]"
                      : "text-[#A5E849]"
                  )}
                  aria-hidden="true"
                />
              </a>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#A5E849] text-[#073B35] transition-colors hover:bg-[#96DC37] cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
