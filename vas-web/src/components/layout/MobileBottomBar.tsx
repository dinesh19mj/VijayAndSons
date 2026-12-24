"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headset, House, Images, Layers } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { cn } from "@/lib/utils";

const dockItems = [
  { label: "Home", href: "/", icon: House },
  { label: "Services", href: "/invisible-grills", icon: Layers },
  { label: "Projects", href: "/projects", icon: Images },
  { label: "Contact", href: "/contact", icon: Headset },
];

const routeWhatsAppMessages: Record<string, string> = {
  "/invisible-grills":
    "Hello Vijay and Sons, I am interested in installing invisible grills. Please share more details.",
  "/sports-nets":
    "Hello Vijay and Sons, I need sports net installation. Please contact me with the available solutions.",
  "/safety-nets":
    "Hello Vijay and Sons, I need safety net installation. Please share the details.",
  "/cloth-drying-hangers":
    "Hello Vijay and Sons, I am interested in cloth drying hanger systems.",
};

export function MobileBottomBar() {
  const pathname = usePathname();
  const whatsappHref = getWhatsAppUrl(routeWhatsAppMessages[pathname]);

  return (
    <div
      role="navigation"
      aria-label="Mobile quick navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-safe md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5 pb-1">
        {/* Floating White Pill Navigation Bar */}
        <div className="pointer-events-auto flex flex-1 items-center justify-between rounded-full border border-[#DCE6DE] bg-white/95 px-2 py-1.5 shadow-[0_14px_34px_-10px_rgba(7,59,53,0.28)] backdrop-blur-md">
          {dockItems.map(({ label, href, icon: Icon }) => {
            const isActive =
              href === "/"
                ? pathname === "/"
                : href === "/invisible-grills"
                  ? [
                      "/invisible-grills",
                      "/sports-nets",
                      "/safety-nets",
                      "/cloth-drying-hangers",
                    ].includes(pathname)
                  : pathname === href;

            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex min-h-[44px] flex-1 flex-col items-center justify-center gap-1 px-2 py-1 transition-colors",
                  isActive
                    ? "text-[#0D7565]"
                    : "text-[#71817A] hover:text-[#073B35]"
                )}
              >
                <Icon
                  strokeWidth={isActive ? 2.4 : 1.8}
                  className={cn(
                    "h-[19px] w-[19px] transition-transform duration-200",
                    isActive
                      ? "scale-105 text-[#0D7565]"
                      : "text-[#71817A]"
                  )}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    "font-heading text-[10px] leading-none",
                    isActive
                      ? "font-extrabold text-[#073B35]"
                      : "font-semibold text-[#71817A]"
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Circular Floating WhatsApp Action Button */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Vijay and Sons on WhatsApp"
          className="pointer-events-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#A5E849] bg-[#073B35] text-[#A5E849] shadow-[0_12px_28px_-6px_rgba(7,59,53,0.45)] ring-4 ring-[#A5E849]/25 transition-transform active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.91-9.89 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
