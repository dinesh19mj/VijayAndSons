"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Grid2x2,
  Info,
  Shield,
  Shirt,
  Trophy,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuLinks = [
  { label: "Invisible Grills", href: "/invisible-grills", icon: Grid2x2 },
  { label: "Sports Nets", href: "/sports-nets", icon: Trophy },
  { label: "Safety Nets", href: "/safety-nets", icon: Shield },
  { label: "Cloth Drying Hangers", href: "/cloth-drying-hangers", icon: Shirt },
  { label: "About Us", href: "/about", icon: Info },
];

export function MobileNavigation({
  isOpen,
  onClose,
}: MobileNavigationProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#073B35]/35 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="fixed inset-y-0 right-0 flex w-full max-w-[300px] flex-col bg-[#F6F8F3] text-[#243631] shadow-2xl"
          >
            {/* Minimal Light Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#DCE6DE] bg-white px-4 py-4">
              <BrandLogo variant="dark" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6DE] bg-[#F6F8F3] text-[#073B35] transition-colors hover:bg-[#E4F0E9] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Clean Single-Card Menu List */}
            <nav aria-label="Mobile navigation" className="flex-1 p-4">
              <ul className="overflow-hidden rounded-[18px] border border-[#DCE6DE] bg-white divide-y divide-[#DCE6DE]/60 shadow-[0_6px_18px_-12px_rgba(7,59,53,0.12)]">
                {menuLinks.map(({ label, href, icon: Icon }) => {
                  const active = isRouteActive(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={onClose}
                        className={cn(
                          "flex min-h-[52px] items-center justify-between gap-3 px-3.5 py-2.5 transition-colors",
                          active
                            ? "bg-[#E4F0E9]/70 text-[#073B35]"
                            : "text-[#073B35] hover:bg-[#F6F8F3]"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex h-9 w-9 items-center justify-center rounded-[10px]",
                              active
                                ? "bg-[#073B35] text-[#A5E849]"
                                : "bg-[#E4F0E9] text-[#0D7565]"
                            )}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-heading text-sm font-bold">
                            {label}
                          </span>
                        </span>
                        <ChevronRight
                          className="h-4 w-4 text-[#71817A]"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
