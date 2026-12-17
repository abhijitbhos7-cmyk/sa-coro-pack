"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cog,
  Cpu,
  Package,
  Pill,
  ShoppingBag,
  Truck,
  Utensils,
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { industriesData } from "@/data/homeData";

function getIndustryIcon(title = "") {
  const lower = title.toLowerCase();
  if (
    lower.includes("e-comm") ||
    lower.includes("ecomm") ||
    lower.includes("retail")
  ) {
    return ShoppingBag;
  }
  if (
    lower.includes("pharma") ||
    lower.includes("health") ||
    lower.includes("med")
  ) {
    return Pill;
  }
  if (
    lower.includes("food") ||
    lower.includes("bev") ||
    lower.includes("fmcg") ||
    lower.includes("agri")
  ) {
    return Utensils;
  }
  if (lower.includes("elec") || lower.includes("tech")) {
    return Cpu;
  }
  if (
    lower.includes("auto") ||
    lower.includes("eng") ||
    lower.includes("indus") ||
    lower.includes("manuf")
  ) {
    return Cog;
  }
  if (
    lower.includes("logis") ||
    lower.includes("ship") ||
    lower.includes("export") ||
    lower.includes("ware")
  ) {
    return Truck;
  }
  return Package;
}

export default function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!industriesData || industriesData.length === 0) {
    return null;
  }

  const total = industriesData.length;
  const activeIndustry = industriesData[activeIndex] || industriesData[0];
  const activeNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(total).padStart(2, "0");
  const ActiveIcon = getIndustryIcon(activeIndustry.title);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="overflow-x-clip border-y border-neutral-200 bg-brand-gray py-12 sm:py-16 lg:py-20">
      <div className="w-full site-px">
        <ScrollReveal direction="left" distance={56} className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
            Sector Expertise
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
            Industries We Serve
          </h2>
          <p className="mt-3 text-sm text-neutral-600 sm:text-base">
            Purpose-built packaging solutions engineered for demanding supply
            chains.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="right" distance={48} delay={0.1}>
          <div
            role="tablist"
            aria-label="Industries We Serve"
            className="no-scrollbar -mx-1 mt-7 flex items-center gap-2 overflow-x-auto px-1 pb-2 sm:mt-8 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:pb-0 lg:mt-10 lg:gap-3"
          >
            {industriesData.map((industry, idx) => {
              const isActive = idx === activeIndex;
              const Icon = getIndustryIcon(industry.title);
              const numberLabel = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={industry.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? "border-brand-red text-white"
                      : "border-neutral-200/90 bg-white text-brand-charcoal hover:border-brand-red/40 hover:text-brand-red"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeIndustryPill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-brand-red shadow-sm"
                    />
                  )}
                  <span
                    className={`relative z-10 text-[11px] font-bold tabular-nums sm:text-xs ${
                      isActive ? "text-red-100" : "text-neutral-400"
                    }`}
                  >
                    {numberLabel}
                  </span>
                  <Icon
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${
                      isActive ? "text-white" : "text-brand-red"
                    }`}
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    {industry.title}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={48} delay={0.14}>
          <div className="mt-5 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)] sm:mt-6 lg:mt-8">
            <div className="grid lg:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-charcoal lg:col-span-6 lg:aspect-auto lg:min-h-[430px] xl:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeIndustry.title}
                    src={activeIndustry.image}
                    alt={activeIndustry.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-brand-charcoal/85 px-3 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-xs sm:top-5 sm:left-5 sm:px-3.5">
                  <ActiveIcon className="h-3.5 w-3.5 text-red-400" />
                  <span>
                    {activeNumber} / {totalNumber}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10 xl:col-span-5 xl:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndustry.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-0.5 w-6 bg-brand-red" />
                      <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
                        {activeNumber} / Sector Expertise
                      </p>
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-2xl lg:text-3xl">
                      {activeIndustry.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base sm:leading-relaxed">
                      {activeIndustry.description}
                    </p>

                    {Array.isArray(activeIndustry.highlights) &&
                      activeIndustry.highlights.length > 0 && (
                        <ul className="mt-5 space-y-2.5 border-t border-neutral-100 pt-5 sm:mt-6">
                          {activeIndustry.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs font-medium text-neutral-700 sm:text-sm"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                    {Array.isArray(activeIndustry.tags) &&
                      activeIndustry.tags.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {activeIndustry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-neutral-200 bg-brand-gray px-3 py-1 text-xs font-semibold text-neutral-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:gap-4 sm:pt-6">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-dark sm:px-6 sm:py-3"
                  >
                    Explore Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous industry"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next industry"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}