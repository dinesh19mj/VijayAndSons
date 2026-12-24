"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { desktopHeaderNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface DesktopNavigationProps {
  isLightSurface: boolean;
}

export function DesktopNavigation({ isLightSurface }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
      {desktopHeaderNavItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative rounded-[8px] px-3 py-2 text-[14px] font-medium transition-colors",
              isLightSurface
                ? isActive
                  ? "text-[#073B35] font-semibold"
                  : "text-[#243631]/85 hover:text-[#073B35]"
                : isActive
                  ? "text-[#A5E849]"
                  : "text-white/90 hover:text-[#A5E849]"
            )}
          >
            {item.label}
            {isActive && (
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full",
                  isLightSurface ? "bg-[#0D7565]" : "bg-[#A5E849]"
                )}
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
