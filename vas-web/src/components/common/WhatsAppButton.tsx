"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { getWhatsAppUrl } from "@/config/site";

const routeMessages: Record<string, string> = {
  "/invisible-grills":
    "Hello Vijay and Sons, I am interested in installing invisible grills. Please share more details.",
  "/sports-nets":
    "Hello Vijay and Sons, I need sports net installation. Please contact me with the available solutions.",
  "/safety-nets":
    "Hello Vijay and Sons, I need safety net installation. Please share the details.",
  "/cloth-drying-hangers":
    "Hello Vijay and Sons, I am interested in cloth drying hanger systems.",
};

export function WhatsAppButton() {
  const pathname = usePathname();
  const message = routeMessages[pathname];
  const href = getWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vijay and Sons on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#0D7565] text-white shadow-lg ring-2 ring-[#A5E849]/60 transition-all duration-200 hover:scale-105 hover:bg-[#073B35] md:flex"
    >
      <span
        className="absolute inset-0 rounded-full bg-[#A5E849]/25 animate-ping motion-reduce:hidden"
        style={{ animationDuration: "3.2s" }}
        aria-hidden="true"
      />
      <MessageCircle className="relative h-6 w-6 text-[#A5E849]" aria-hidden="true" />
    </a>
  );
}
