"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, Trophy } from "lucide-react";
import { PrimaryButton } from "@/components/common/Buttons";

const sportsApplications = [
  "Badminton Court Nets",
  "Cricket Practice Nets",
  "Football Ground Nets",
  "Volleyball Court Nets",
  "Multi-Sport Facility Nets",
  "Playground Protective Nets",
];

const sportsFeatures = [
  "Customized dimensions",
  "Different facility requirements",
  "Indoor and outdoor applications",
  "Professional installation",
  "Multiple sporting applications",
];

export function SportsNetsHighlight() {
  return (
    <section className="relative overflow-hidden bg-[#073B35] py-16 text-white sm:py-20 lg:py-24">
      {/* Background Sports Facility Image with Forest Green Architectural Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/sports-nets/sports-facility-hero.jpg"
          alt="Sports academy turf court enclosed by professionally installed protective perimeter netting"
          fill
          sizes="100vw"
          className="object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062E29] via-[#073B35]/92 to-[#073B35]/78" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A5E849]">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              Sports Netting Solutions
            </div>

            <h2 className="mt-3 font-heading text-[clamp(1.85rem,3.5vw,2.9rem)] font-bold leading-[1.12] text-white">
              Built for Every Game. Designed for Every Space.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E4F0E9]/85 sm:text-[17px]">
              Customized sports netting solutions for academies, schools,
              playgrounds and sports facilities.
            </p>

            {/* 6 Sports Application Categories */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {sportsApplications.map((app) => (
                <div
                  key={app}
                  className="flex items-center gap-2.5 rounded-[12px] border border-white/12 bg-white/7 px-3.5 py-3 backdrop-blur-sm"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#A5E849]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-white sm:text-[13px]">
                    {app}
                  </span>
                </div>
              ))}
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5">
              {sportsFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2 text-xs font-medium text-[#E4F0E9]/90 sm:text-sm"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#A5E849]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <PrimaryButton href="/sports-nets" size="lg">
                Explore Sports Net Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            </div>
          </motion.div>

          {/* Right Framed Facility Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-white/15 shadow-2xl">
              <Image
                src="/images/sports-nets/badminton-cricket.jpg"
                alt="Indoor badminton and multi-sport training court with neatly tensioned protective netting"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
