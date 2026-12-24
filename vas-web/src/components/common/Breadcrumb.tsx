import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
  className?: string;
}

export function Breadcrumb({
  items,
  theme = "dark",
  className,
}: BreadcrumbProps) {
  const isDark = theme === "dark";

  return (
    <nav aria-label="Breadcrumb" className={cn("mb-5", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        <li>
          <Link
            href="/"
            className={cn(
              "inline-flex items-center gap-1 transition-colors",
              isDark
                ? "text-[#E4F0E9]/75 hover:text-[#A5E849]"
                : "text-[#71817A] hover:text-[#073B35]"
            )}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5",
                  isDark ? "text-white/40" : "text-[#71817A]/60"
                )}
                aria-hidden="true"
              />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    isDark
                      ? "text-[#E4F0E9]/75 hover:text-[#A5E849]"
                      : "text-[#71817A] hover:text-[#073B35]"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className={cn(
                    "font-medium",
                    isDark ? "text-[#A5E849]" : "text-[#073B35]"
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
