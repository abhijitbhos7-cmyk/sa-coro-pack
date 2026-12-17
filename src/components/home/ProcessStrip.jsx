"use client";

import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Factory,
  PenTool,
  Truck,
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { aboutPageData } from "@/data/homeData";

const stepIcons = [ClipboardList, PenTool, Factory, Truck];

const cardDirections = [
  { direction: "left", delay: 0.05 },
  { direction: "up", delay: 0.12 },
  { direction: "up", delay: 0.22 },
  { direction: "right", delay: 0.08 },
];

export default function ProcessStrip() {
  const steps = aboutPageData.workProcess || [];

  return (
    <section className="overflow-x-clip border-b border-neutral-200 bg-white py-12 sm:py-16 lg:py-20">
      <div className="w-full site-px">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <ScrollReveal direction="left" distance={56} className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
              How We Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
              From Spec Sheet to Plant Dispatch
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="right" distance={40} delay={0.1}>
            <Link
              href="/about"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-red transition hover:text-brand-red-dark"
            >
              Our Quality Standards
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="relative mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4 lg:gap-5 xl:gap-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-[2px] bg-gradient-to-r from-brand-red/30 via-neutral-200 to-brand-red/30 lg:block"
          />

          {steps.map((item, idx) => {
            const Icon = stepIcons[idx] || Factory;
            const stepNum = String(idx + 1).padStart(2, "0");
            const motionConfig = cardDirections[idx] || {
              direction: "up",
              delay: idx * 0.08,
            };

            return (
              <ScrollReveal
                key={item.step}
                direction={motionConfig.direction}
                distance={56}
                delay={motionConfig.delay}
                className="flex"
              >
                <div className="group relative flex w-full flex-col rounded-2xl border border-neutral-200/90 bg-brand-gray p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:bg-white hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] sm:p-6 xl:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-red shadow-xs ring-1 ring-neutral-200/80 transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white group-hover:ring-brand-red sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-extrabold tracking-[0.14em] text-neutral-400 uppercase transition-colors group-hover:text-brand-red">
                      {stepNum}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-brand-charcoal transition-colors group-hover:text-brand-red sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>

                  <div className="mt-5 h-0.5 w-10 rounded-full bg-neutral-300 transition-all duration-300 group-hover:w-16 group-hover:bg-brand-red" />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}