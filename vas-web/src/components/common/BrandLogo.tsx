import Image from "next/image";
import Link from "next/link";
import logoLight from "../../../public/images/logo.png";
import logoDark from "../../../public/images/logo-dark.png";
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
        className
      )}
    >
      <Image
        src={isOnDarkBg ? logoDark : logoLight}
        alt="Vijay & Sons"
        width={320}
        height={160}
        priority
        className={cn(
          "w-auto object-contain",
          isOnDarkBg ? "h-16 sm:h-[84px]" : "h-14 sm:h-[78px]"
        )}
      />
    </Link>
  );
}
