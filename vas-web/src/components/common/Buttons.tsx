import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BaseButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

type ButtonProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

const sizeClasses = {
  sm: "px-4 py-2.5 text-sm min-h-[40px]",
  md: "px-6 py-3 text-sm sm:text-[15px] min-h-[46px]",
  lg: "px-7 py-3.5 text-[15px] sm:text-base min-h-[52px]",
};

export function PrimaryButton({
  children,
  className,
  href,
  size = "md",
  fullWidth = false,
  ...props
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#A5E849] font-heading font-semibold text-[#073B35] shadow-sm transition-all duration-200 hover:bg-[#96DC37] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none cursor-pointer",
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className,
  href,
  size = "md",
  fullWidth = false,
  variant = "forest",
  ...props
}: ButtonProps & { variant?: "forest" | "outline-light" | "outline-dark" }) {
  const variantClasses = {
    forest:
      "bg-[#0D7565] text-white hover:bg-[#073B35] border border-transparent",
    "outline-light":
      "bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur-sm",
    "outline-dark":
      "bg-transparent text-[#073B35] border border-[#073B35]/25 hover:border-[#073B35] hover:bg-[#E4F0E9]/60",
  };

  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-[12px] font-heading font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none cursor-pointer",
    sizeClasses[size],
    variantClasses[variant],
    fullWidth && "w-full",
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
