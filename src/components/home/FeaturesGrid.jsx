"use client";

import Link from "next/link";
import {
  Recycle,
  Sliders,
  Truck,
  ShieldCheck,
  Sparkles,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { homeAboutData, featuresData } from "@/data/homeData";

const iconMap = {
  Recycle,
  Sliders,
  Truck,
  ShieldCheck,
  Sparkles,
  Lightbulb,
};

const HEX_CLIP =
  "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

function HexFeatureCard({ item, index }) {
  const Icon = iconMap[item.icon] || ShieldCheck;
  const col = index % 3;
  const direction = col === 0 ? "left" : col === 2 ? "right" : "up";
  const delay = col === 1 ? 0.14 : 0.06;

  return (
    <ScrollReveal direction={direction} distance={52} delay={delay}>
      <div className="group relative h-[296px] w-[258px] shrink-0 drop-shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 hover:drop-shadow-[0_18px_32px_rgba(139,0,0,0.18)] sm:h-[304px] sm:w-[264px] md:h-[316px] md:w-[274px] lg:h-[280px] lg:w-[240px] xl:h-[330px] xl:w-[286px]">
        <div
          style={{ clipPath: HEX_CLIP }}
          className="h-full w-full bg-neutral-200/90 p-[2px] transition-colors duration-300 group-hover:bg-brand-red"
        >
          <div
            style={{ clipPath: HEX_CLIP }}
            className="flex h-full w-full flex-col items-center justify-center bg-white px-6 py-12 text-center lg:px-5 lg:py-11 xl:px-7 xl:py-14"
          >
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-brand-red transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-red group-hover:text-white xl:mb-3.5 xl:h-12 xl:w-12">
              <Icon className="h-5 w-5 xl:h-6 xl:w-6" />
            </div>

            <h3 className="text-base font-extrabold leading-snug text-brand-charcoal transition-colors duration-300 group-hover:text-brand-red lg:text-[15px] xl:text-lg">
              {item.title}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-neutral-600 lg:text-[12px] xl:text-[13px]">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function FeaturesGrid() {
  const topRow = featuresData.items.slice(0, 3);
  const bottomRow = featuresData.items.slice(3, 6);

  return (
    <>
      <section className="overflow-x-clip bg-white py-12 sm:py-16 lg:py-20">
        <div className="w-full site-px">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal
              direction="left"
              distance={60}
              className="lg:col-span-5"
            >
              <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
                {homeAboutData.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
                {homeAboutData.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              distance={60}
              delay={0.12}
              className="lg:col-span-7"
            >
              <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                {homeAboutData.description}
              </p>
              <Link
                href={homeAboutData.cta.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:text-brand-red-dark"
              >
                {homeAboutData.cta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="overflow-x-clip border-y border-neutral-200 bg-brand-gray py-12 sm:py-16 lg:py-20">
        <div className="w-full site-px">
          <ScrollReveal
            direction="up"
            distance={36}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
              {featuresData.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
              {featuresData.title}
            </h2>
            <p className="mt-3 text-sm text-neutral-600 sm:text-base">
              {featuresData.subtitle}
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 justify-items-center gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:hidden">
            {featuresData.items.map((item, idx) => (
              <HexFeatureCard key={item.title} item={item} index={idx} />
            ))}
          </div>

          <div className="mt-12 hidden flex-col items-center lg:flex xl:mt-14">
            <div className="flex items-center justify-center lg:-translate-x-[64px] lg:gap-4 xl:-translate-x-[76px] xl:gap-5">
              {topRow.map((item, idx) => (
                <HexFeatureCard key={item.title} item={item} index={idx} />
              ))}
            </div>

            <div className="flex items-center justify-center lg:-mt-[56px] lg:translate-x-[64px] lg:gap-4 xl:-mt-[64px] xl:translate-x-[76px] xl:gap-5">
              {bottomRow.map((item, idx) => (
                <HexFeatureCard key={item.title} item={item} index={idx + 3} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}