import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]",
            isDark ? "text-[#A5E849]" : "text-[#0D7565]"
          )}
        >
          <span className="h-[2px] w-6 bg-[#A5E849]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-[1.15]",
          isDark ? "text-white" : "text-[#073B35]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-[17px]",
            isDark ? "text-[#E4F0E9]/80" : "text-[#71817A]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
