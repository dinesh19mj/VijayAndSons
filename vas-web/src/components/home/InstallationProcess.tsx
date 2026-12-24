"use client";

import { motion } from "framer-motion";
import {
  ChevronRight,
  FileText,
  MessageSquareText,
  Ruler,
  Wrench,
} from "lucide-react";
import { installationSteps } from "@/config/services";

const stepIcons = [MessageSquareText, Ruler, FileText, Wrench];

export function InstallationProcess() {
  return (
    <section className="relative bg-[#F6F8F3] py-16 sm:py-20 lg:py-24 border-t border-[#DCE6DE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE6DE] bg-white px-4 py-1.5 shadow-2xs">
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D7565]">
              Simple &amp; Transparent
            </span>
            <span
              className="h-1.5 w-4 rounded-full bg-[#A5E849]"
              aria-hidden="true"
            />
          </div>

          <h2 className="mt-4 font-heading text-[clamp(2rem,3.6vw,2.95rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#073B35]">
            From Enquiry to{" "}
            <span className="text-[#0D7565]">Installation</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#71817A] sm:text-base">
            A clear four-step process focused on understanding your space and
            delivering a neat, customized installation.
          </p>
        </div>

        {/* Connected 4-Step Architectural Cards */}
        <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {installationSteps.map((item, index) => {
            const StepIcon = stepIcons[index] ?? Wrench;
            return (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between rounded-[22px] border border-[#DCE6DE] bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D7565]/40 hover:shadow-[var(--shadow-elevated)]"
              >
                {/* Subtle Desktop Step Connector Chevron */}
                {index < installationSteps.length - 1 && (
                  <span
                    className="pointer-events-none absolute -right-3.5 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE6DE] bg-[#F6F8F3] text-[#0D7565] shadow-2xs lg:flex"
                    aria-hidden="true"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </span>
                )}

                <div>
                  {/* Top Row: Icon Badge + Step Pill */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#E4F0E9] text-[#0D7565] transition-all duration-300 group-hover:bg-[#073B35] group-hover:text-[#A5E849]">
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span className="rounded-full border border-[#DCE6DE] bg-[#F6F8F3] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#073B35] transition-colors duration-300 group-hover:border-[#073B35] group-hover:bg-[#073B35] group-hover:text-[#A5E849]">
                      Step {item.step}
                    </span>
                  </div>

                  {/* Step Title & Description */}
                  <h3 className="mt-6 font-heading text-lg font-extrabold text-[#073B35]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#71817A]">
                    {item.description}
                  </p>
                </div>

                {/* 4-Segment Visual Progress Bar */}
                <div
                  className="mt-6 grid grid-cols-4 gap-1.5 pt-4 border-t border-[#DCE6DE]/70"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3].map((seg) => (
                    <span
                      key={seg}
                      className={`h-1.5 rounded-full transition-colors duration-300 ${
                        seg <= index
                          ? "bg-[#0D7565] group-hover:bg-[#A5E849]"
                          : "bg-[#E4F0E9]"
                      }`}
                    />
                  ))}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
