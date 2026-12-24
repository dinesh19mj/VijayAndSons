import { Building2, Compass, Home, LayoutGrid } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

interface ApplicationItem {
  title: string;
  description: string;
}

interface ServiceApplicationsProps {
  eyebrow?: string;
  title: string;
  description?: string;
  applications: ApplicationItem[];
}

const appIcons = [Building2, LayoutGrid, Home, Compass];

export function ServiceApplications({
  eyebrow = "Suitable Applications",
  title,
  description,
  applications,
}: ServiceApplicationsProps) {
  return (
    <section className="bg-[#F6F8F3] py-10 md:py-20">
      {/* Dedicated Clean Native-App Grouped List View (< 768px) */}
      <div className="mx-auto max-w-md px-4 md:hidden">
        <div className="mb-5">
          <div className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0D7565]">
            <span className="h-[2.5px] w-4 rounded-full bg-[#A5E849]" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="mt-1.5 font-heading text-[22px] font-extrabold leading-tight text-[#073B35]">
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 text-xs leading-relaxed text-[#71817A]">
              {description}
            </p>
          )}
        </div>

        {/* Unified White Grouped Card */}
        <div className="overflow-hidden rounded-[22px] border border-[#DCE6DE] bg-white divide-y divide-[#DCE6DE]/70 shadow-[0_10px_28px_-14px_rgba(7,59,53,0.14)]">
          {applications.map((app, index) => {
            const Icon = appIcons[index % appIcons.length];
            return (
              <div
                key={app.title}
                className="relative flex items-start gap-3.5 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E4F0E9] text-[#0D7565]">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-sm font-bold text-[#073B35]">
                    {app.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#71817A]">
                    {app.description}
                  </p>
                </div>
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

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {applications.map((app, index) => (
            <div
              key={app.title}
              className="rounded-[20px] border border-[#DCE6DE] bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#073B35] font-heading text-xs font-bold text-[#A5E849]">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#073B35]">
                {app.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#71817A]">
                {app.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
