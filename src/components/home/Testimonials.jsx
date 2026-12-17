"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { testimonialsData } from "@/data/homeData";

const CHAMFER_CLIP =
  "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% calc(100% - 34px), calc(100% - 34px) 100%, 0 100%)";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  const total = testimonialsData.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isPaused || total <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2500);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const currentNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(total).padStart(2, "0");

  return (
    <section className="overflow-x-clip bg-white py-12 sm:py-16 lg:py-20">
      <div className="w-full site-px">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-8"
        >
          <ScrollReveal direction="left" distance={56} className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
              Testimonials
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
              Trusted by Brands Across Maharashtra
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
              Discover how SA Coro Pack empowers brands with reliable,
              sustainable packaging.
            </p>

            <div className="mt-7 flex items-center gap-4 sm:mt-8">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-red text-white shadow-md transition hover:scale-105 hover:bg-brand-red-dark active:scale-95 sm:h-12 sm:w-12"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-red text-white shadow-md transition hover:scale-105 hover:bg-brand-red-dark active:scale-95 sm:h-12 sm:w-12"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              <div className="ml-2 flex items-baseline gap-1 text-base font-medium tabular-nums">
                <span className="text-lg font-extrabold text-brand-charcoal">
                  {currentNumber}
                </span>
                <span className="text-neutral-400">/</span>
                <span className="text-neutral-400">{totalNumber}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {testimonialsData.map((item, idx) => (
                <button
                  key={item.company}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial from ${item.company}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-8 bg-brand-red"
                      : "w-2 bg-neutral-300 hover:bg-brand-red/50"
                  }`}
                />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            distance={60}
            delay={0.12}
            className="relative flex min-h-[365px] items-center justify-center py-4 pr-6 sm:min-h-[340px] sm:pr-12 lg:col-span-7 lg:pr-12"
          >
            <div className="relative h-[340px] w-full max-w-[560px] sm:h-[300px]">
              {testimonialsData.map((item, idx) => {
                const offset = (idx - activeIndex + total) % total;
                const isFront = offset === 0;
                const isVisibleInStack = offset <= 2;

                const xOffset = isCompact
                  ? offset === 0
                    ? 0
                    : offset === 1
                    ? 12
                    : offset === 2
                    ? 22
                    : 28
                  : offset === 0
                  ? 0
                  : offset === 1
                  ? 26
                  : offset === 2
                  ? 50
                  : 60;

                const yOffset = isCompact
                  ? offset === 0
                    ? 0
                    : offset === 1
                    ? 8
                    : offset === 2
                    ? 16
                    : 20
                  : offset === 0
                  ? 0
                  : offset === 1
                  ? 10
                  : offset === 2
                  ? 20
                  : 26;

                const rotateDeg = isCompact
                  ? offset === 0
                    ? 0
                    : offset === 1
                    ? 1.8
                    : offset === 2
                    ? 3.5
                    : 4.5
                  : offset === 0
                  ? 0
                  : offset === 1
                  ? 3.5
                  : offset === 2
                  ? 7
                  : 9;

                const scaleVal =
                  offset === 0
                    ? 1
                    : offset === 1
                    ? 0.96
                    : offset === 2
                    ? 0.92
                    : 0.88;
                const zIdx = total - offset;

                const cardSurface =
                  offset === 0
                    ? "bg-white"
                    : offset === 1
                    ? "bg-neutral-50"
                    : "bg-neutral-100";

                const accentBar =
                  offset === 0
                    ? "bg-brand-red"
                    : offset === 1
                    ? "bg-brand-red/75"
                    : "bg-brand-red/50";

                return (
                  <motion.div
                    key={item.company}
                    onClick={() => {
                      if (!isFront) setActiveIndex(idx);
                    }}
                    initial={false}
                    animate={{
                      x: xOffset,
                      y: yOffset,
                      rotate: rotateDeg,
                      scale: scaleVal,
                      opacity: isVisibleInStack
                        ? isFront
                          ? 1
                          : offset === 1
                          ? 0.96
                          : 0.9
                        : 0,
                      zIndex: zIdx,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 26,
                    }}
                    style={{
                      transformOrigin: "bottom left",
                      pointerEvents: isVisibleInStack ? "auto" : "none",
                    }}
                    className={`absolute inset-0 select-none ${
                      isFront
                        ? "drop-shadow-[0_18px_36px_rgba(0,0,0,0.14)]"
                        : "cursor-pointer drop-shadow-[0_10px_22px_rgba(0,0,0,0.09)]"
                    }`}
                  >
                    <div
                      style={{ clipPath: CHAMFER_CLIP }}
                      className={`h-full w-full rounded-l-xl p-[1.5px] transition-colors duration-300 ${
                        isFront ? "bg-neutral-300/90" : "bg-neutral-300/80"
                      }`}
                    >
                      <div
                        style={{ clipPath: CHAMFER_CLIP }}
                        className={`relative flex h-full w-full flex-col justify-between rounded-l-[11px] py-6 pr-7 pl-7 sm:py-8 sm:pr-11 sm:pl-10 ${cardSurface}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-2 transition-colors duration-300 sm:w-2.5 ${accentBar}`}
                        />

                        <div>
                          <div className="mb-3 flex items-center justify-between gap-3 sm:mb-3.5 sm:gap-4">
                            <span className="text-xs font-extrabold tracking-wider text-brand-red uppercase">
                              {item.company}
                            </span>
                            <Quote className="h-5 w-5 shrink-0 text-neutral-300 sm:h-6 sm:w-6" />
                          </div>
                          <p className="text-[13px] leading-relaxed text-neutral-700 sm:text-[15px]">
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </div>

                        <div className="mt-4 flex items-center gap-3 border-t border-neutral-200/90 pt-3.5 sm:mt-5 sm:gap-3.5 sm:pt-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white shadow-xs sm:h-11 sm:w-11 sm:text-sm">
                            {item.initial}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-brand-charcoal">
                              {item.name}
                            </p>
                            <p className="truncate text-xs text-neutral-500">
                              {item.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="up" distance={44} delay={0.08}>
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-xl bg-brand-charcoal p-6 text-white shadow-md sm:mt-16 sm:flex-row sm:items-center sm:gap-6 sm:p-10 lg:mt-20">
            <div>
              <h3 className="text-xl font-bold sm:text-2xl">
                Need Custom Corrugated Boxes or Bulk Tapes?
              </h3>
              <p className="mt-2 text-sm text-neutral-300">
                Share your dimensions and quantity for quick sampling and
                competitive B2B pricing from our Pune plant.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-dark sm:w-auto"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}