import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className }: BrandLogoProps) {
  const isOnDarkBg = variant === "light";

  return (
    <Link
      href="/"
      aria-label="Vijay and Sons - Home"
      className={cn(
        "inline-flex items-center transition-opacity duration-200 hover:opacity-90",
        isOnDarkBg &&
          "rounded-[12px] bg-white/95 px-2.5 py-1 shadow-xs ring-1 ring-white/20",
        className
      )}
    >
      <Image
        src="/images/logo.png"
        alt="Vijay & Sons"
        width={260}
        height={130}
        priority
        className={cn(
          "w-auto object-contain",
          isOnDarkBg ? "h-12 sm:h-14" : "h-14 sm:h-16"
        )}
      />
    </Link>
  );
}
