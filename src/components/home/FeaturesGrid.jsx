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
      <div className="group relative h-[310px] w-[270px] shrink-0 drop-shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 hover:drop-shadow-[0_18px_32px_rgba(139,0,0,0.18)] sm:h-[330px] sm:w-[286px]">
        <div
          style={{ clipPath: HEX_CLIP }}
          className="h-full w-full bg-neutral-200/90 p-[2px] transition-colors duration-300 group-hover:bg-brand-red"
        >
          <div
            style={{ clipPath: HEX_CLIP }}
            className="flex h-full w-full flex-col items-center justify-center bg-white px-7 py-14 text-center"
          >
            <div className="mb-3.5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-brand-red transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-red group-hover:text-white">
              <Icon className="h-6 w-6" />
            </div>

            <h3 className="text-base font-extrabold leading-snug text-brand-charcoal transition-colors duration-300 group-hover:text-brand-red sm:text-lg">
              {item.title}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-[13px]">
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
      <section className="overflow-x-clip bg-white py-16 lg:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal direction="left" distance={60} className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
                {homeAboutData.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-charcoal sm:text-4xl">
                {homeAboutData.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              distance={60}
              delay={0.12}
              className="lg:col-span-7"
            >
              <p className="text-base leading-relaxed text-neutral-600">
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

      <section className="overflow-x-clip border-y border-neutral-200 bg-brand-gray py-16 lg:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <ScrollReveal direction="up" distance={36} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
              {featuresData.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-charcoal sm:text-4xl">
              {featuresData.title}
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              {featuresData.subtitle}
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:hidden">
            {featuresData.items.map((item, idx) => (
              <HexFeatureCard key={item.title} item={item} index={idx} />
            ))}
          </div>

          <div className="mt-14 hidden flex-col items-center lg:flex">
            <div className="flex -translate-x-[76px] items-center justify-center gap-5">
              {topRow.map((item, idx) => (
                <HexFeatureCard key={item.title} item={item} index={idx} />
              ))}
            </div>

            <div className="-mt-[64px] flex translate-x-[76px] items-center justify-center gap-5">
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