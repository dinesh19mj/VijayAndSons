import {
  Building2,
  CheckCircle2,
  Eye,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

interface ServiceFeaturesProps {
  eyebrow?: string;
  title: string;
  description?: string;
  features: string[];
}

const mobileIcons = [
  Sparkles,
  Eye,
  ShieldCheck,
  SlidersHorizontal,
  Building2,
  CheckCircle2,
];

export function ServiceFeatures({
  eyebrow = "Key Features & Benefits",
  title,
  description,
  features,
}: ServiceFeaturesProps) {
  const leadFeature = features[0];
  const restFeatures = features.slice(1);

  return (
    <section className="bg-[#F6F8F3] py-10 border-y border-[#DCE6DE] md:bg-white md:py-20">
      {/* Dedicated Stylish Mobile Bento View (< 768px) */}
      <div className="mx-auto max-w-md px-4 md:hidden">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE6DE] bg-white px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
            <span className="h-1.5 w-3 rounded-full bg-[#A5E849]" />
            {eyebrow}
            <span className="h-1.5 w-3 rounded-full bg-[#A5E849]" />
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-[#073B35]">
            {title}
          </h2>
          {description && (
            <p className="mt-2 text-xs leading-relaxed text-[#71817A]">
              {description}
            </p>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {/* Featured Top Full-Width Bento Card */}
          {leadFeature && (
            <div className="relative col-span-2 overflow-hidden rounded-[20px] bg-[#073B35] p-4 text-white shadow-[0_14px_30px_-14px_rgba(7,59,53,0.45)]">
              <div
                className="pointer-events-none absolute inset-0 arch-vertical-lines opacity-25"
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#A5E849] text-[#073B35] shadow-xs">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#A5E849]">
                    Primary Advantage
                  </span>
                  <p className="mt-0.5 font-heading text-[15px] font-bold leading-snug text-white">
                    {leadFeature}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Balanced 2-Column Tactile White Bento Tiles */}
          {restFeatures.map((feature, idx) => {
            const Icon = mobileIcons[(idx + 1) % mobileIcons.length];
            const isLastOdd =
              idx === restFeatures.length - 1 && restFeatures.length % 2 === 1;

            return (
              <div
                key={feature}
                className={`relative flex flex-col justify-between rounded-[18px] border border-[#DCE6DE] bg-white p-4 shadow-[0_8px_20px_-14px_rgba(7,59,53,0.16)] ${
                  isLastOdd ? "col-span-2 flex-row items-center gap-3.5" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E4F0E9] text-[#0D7565]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  {!isLastOdd && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#A5E849]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p
                  className={`font-heading text-[13px] font-bold leading-snug text-[#073B35] ${
                    isLastOdd ? "flex-1" : "mt-3.5"
                  }`}
                >
                  {feature}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop & Tablet View (>= 768px) — Unchanged */}
      <div className="mx-auto hidden max-w-7xl px-4 sm:px-6 md:block lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3.5 rounded-[16px] border border-[#DCE6DE] bg-[#F6F8F3]/70 p-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E4F0E9] text-[#0D7565]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="pt-1 font-heading text-sm font-semibold text-[#073B35] sm:text-[15px]">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
