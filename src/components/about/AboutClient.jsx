"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  Lightbulb,
  Users,
  ShieldCheck,
  RefreshCw,
  HeartHandshake,
  Award,
  Scale,
  Leaf,
  ArrowRight,
} from "lucide-react";
import { aboutPageData } from "@/data/homeData";

const processImages = [
  "/images/industries/ecommerce.jpg",
  "/images/products/flat-boxes.jpg",
  "/images/industries/pharma.jpg",
  "/images/products/heavy-duty-boxes.jpg",
];

const circleStats = [
  { value: "20+", label: "Years of Experience" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "500+", label: "Customer Served" },
  { value: "520+", label: "Projects Completed" },
];

const officeSlides = [
  {
    src: "/images/hero/factory-hero.jpg",
    alt: "SA Coro Pack Production & Operations",
  },
  {
    src: "/images/industries/electronics.jpg",
    alt: "SA Coro Pack Packaging Precision",
  },
  {
    src: "/images/industries/pharma.jpg",
    alt: "SA Coro Pack Quality Workspace",
  },
];

const valueIcons = {
  Adaptable: RefreshCw,
  "Customer-Centric": HeartHandshake,
  Excellence: Award,
  Integrity: Scale,
  Sustainability: Leaf,
};

function RotatingStatCircle({ value, label, startCount }) {
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCount) return;

    const step = 5;
    const duration = 3500;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      const raw = eased * target;

      const stepped =
        progress < 1
          ? Math.min(target, Math.floor(raw / step) * step)
          : target;

      setCount(stepped);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [startCount, target]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="group relative mx-auto flex h-52 w-52 cursor-pointer items-center justify-center sm:h-56 sm:w-56"
    >
      {/* Outer Orbit Ring + Rotating Red Dot (rotates smoothly on hover) */}
      <div className="orbit-ring pointer-events-none absolute inset-0 rounded-full border border-brand-red/35 transition-colors duration-300 group-hover:border-brand-red">
        <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-brand-red shadow-[0_0_12px_rgba(139,0,0,0.75)]" />
      </div>

      {/* White Halo Ring */}
      <div className="flex h-44 w-44 items-center justify-center rounded-full bg-white p-2.5 shadow-[0_14px_35px_rgba(0,0,0,0.12)] transition-transform duration-300 group-hover:scale-105 sm:h-48 sm:w-48">
        {/* Solid Crimson Inner Circle */}
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#9e0b0b] to-[#6b0000] px-4 text-center text-white shadow-inner">
          <span className="text-3xl font-extrabold tabular-nums sm:text-4xl">
            {count}
            {suffix}
          </span>
          <span className="mt-1.5 text-xs font-medium leading-snug text-red-100 sm:text-sm">
            {label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutClient() {
  const statsRef = useRef(null);
  const [startStats, setStartStats] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // Trigger 0 -> 5 -> 10 dynamic counter when circle stats scroll into view
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle office photos every 3.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % officeSlides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const officeIcons = [Lightbulb, Users, ShieldCheck];

  return (
    <div className="overflow-x-hidden bg-white">
      {/* 1. Full-Width Dark Hero Banner */}
      <section className="relative flex min-h-[420px] items-center justify-center bg-brand-charcoal pb-36 pt-20 text-center text-white sm:min-h-[480px]">
        <img
          src="/images/hero/factory-hero.jpg"
          alt="SA Coro Pack Packaging Solutions"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/65" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-4xl px-6"
        >
          <p className="text-xs font-bold tracking-[0.22em] text-neutral-200 uppercase sm:text-sm">
            {aboutPageData.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
            {aboutPageData.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-200 sm:text-base">
            With over 20 years of expertise, SA Coro Pack has been trusted by
            hundreds of businesses for high-quality corrugated boxes, tapes and
            custom packaging.
          </p>
        </motion.div>
      </section>

      {/* 2. Overlapping Elevated White Card (About Us + Best Quality) */}
      <section className="relative z-20 -mt-24 px-4 pb-16 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-6xl space-y-16 rounded-3xl border border-neutral-100 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.1)] sm:p-12 lg:p-16"
        >
          {/* Row 1: About Us */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-extrabold text-brand-red sm:text-4xl">
                About Us
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                For everyday since 2005, SA Coro Pack has been making the best
                packaging boxes. We help many types of businesses like FMCG,
                Pharma, Cosmetics, Cloth shops, Retail Shops, and Online
                sellers.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {aboutPageData.intro}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-md">
                <img
                  src="/images/products/corrugated-boxes.jpg"
                  alt="SA Coro Pack Corrugated Boxes"
                  className="h-72 w-full object-cover transition duration-500 hover:scale-105 sm:h-80"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Best Quality & Eco-Friendly */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-md">
                <img
                  src="/images/products/mailer-boxes.jpg"
                  alt="Eco-Friendly Corrugated Packaging"
                  className="h-72 w-full object-cover transition duration-500 hover:scale-105 sm:h-80"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <h2 className="text-3xl font-extrabold text-brand-red sm:text-4xl">
                Best Quality &amp; Eco-Friendly
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {aboutPageData.qualityCopy}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                We also care about nature. That is why we provide sustainable
                and eco-friendly packaging solutions that are good for the
                environment and also easy on your pocket.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. How It Work Process! — 4 Rounded Cards with Circular Photos */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center text-3xl font-extrabold text-brand-charcoal sm:text-4xl"
          >
            How It Work Process!
          </motion.h2>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPageData.workProcess.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col items-center rounded-[28px] border border-neutral-100 bg-white px-6 py-8 text-center shadow-[0_12px_35px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(139,0,0,0.14)]"
              >
                {/* Circular Cropped Image */}
                <div className="mb-6 h-36 w-36 overflow-hidden rounded-full border-4 border-neutral-50 shadow-md">
                  <img
                    src={processImages[idx]}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <h3 className="text-lg font-bold text-brand-red">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  {item.description}
                </p>

                <span className="mt-6 text-xs font-extrabold tracking-widest text-brand-red uppercase">
                  {item.step}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Rotating Circle Stats Cards Section */}
      <section ref={statsRef} className="bg-brand-gray py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {circleStats.map((stat) => (
              <RotatingStatCircle
                key={stat.label}
                value={stat.value}
                label={stat.label}
                startCount={startStats}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Office, Our Energy — Auto-Sliding Photo Showcase */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          {/* Animated Crossfade Image Box */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral-100 shadow-lg">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slideIndex}
                  src={officeSlides[slideIndex].src}
                  alt={officeSlides[slideIndex].alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Slide Dots */}
              <div className="absolute right-4 bottom-4 z-10 flex gap-2">
                {officeSlides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlideIndex(i)}
                    aria-label={`View slide ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      slideIndex === i
                        ? "w-7 bg-brand-red"
                        : "w-2.5 bg-white/80 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <h2 className="text-3xl font-extrabold text-brand-red sm:text-4xl">
              {aboutPageData.officeEnergy.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {aboutPageData.officeEnergy.subtitle}
            </p>

            <ul className="mt-7 space-y-5">
              {aboutPageData.officeEnergy.points.map((point, idx) => {
                const Icon = officeIcons[idx] || CheckCircle2;
                return (
                  <li key={point} className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-brand-red shadow-xs">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-brand-charcoal sm:text-base">
                      {point}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 border-l-4 border-brand-red pl-4 text-sm font-semibold italic text-brand-red sm:text-base">
              &ldquo;{aboutPageData.officeEnergy.quote}&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* 6. Our Vision & Mission */}
      <section className="border-t border-neutral-100 bg-brand-gray py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-brand-red sm:text-4xl">
              Our Vision &amp; Mission
            </h2>
            <p className="mt-3 text-sm text-neutral-600 sm:text-base">
              Driving reliable, sustainable packaging that strengthens supply
              chains and elevates brands.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border-t-4 border-brand-red bg-white p-8 shadow-md"
            >
              <h3 className="text-2xl font-bold text-brand-charcoal">
                Our Vision
              </h3>
              <ul className="mt-5 space-y-3">
                {aboutPageData.vision.map((v) => (
                  <li
                    key={v}
                    className="flex items-start gap-3 text-sm text-neutral-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border-t-4 border-brand-red bg-white p-8 shadow-md"
            >
              <h3 className="text-2xl font-bold text-brand-charcoal">
                Our Mission
              </h3>
              <ul className="mt-5 space-y-3">
                {aboutPageData.mission.map((m) => (
                  <li
                    key={m}
                    className="flex items-start gap-3 text-sm text-neutral-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Core Values — Full-Width Deep Crimson Band */}
      <section className="bg-brand-red py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
            Core Values
          </h2>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {aboutPageData.coreValues.map((val, idx) => {
              const Icon = valueIcons[val.title] || ShieldCheck;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-xl bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-6 w-6 shrink-0 text-white" />
                    <h3 className="text-xl font-bold text-white">
                      {val.title}
                    </h3>
                  </div>
                  <div className="my-3 h-0.5 w-16 bg-white/40" />
                  <p className="text-sm leading-relaxed text-red-100">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Our Legacy — Alternating Vertical Center-Line Timeline (2005–2025) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <h2 className="text-center text-3xl font-extrabold text-brand-red sm:text-4xl">
            Our Legacy
          </h2>

          <div className="relative mt-14">
            {/* Vertical Center Crimson Line (Desktop) */}
            <div className="absolute top-0 bottom-0 left-5 w-0.5 bg-brand-red/70 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-10 md:space-y-12">
              {aboutPageData.timeline.map((milestone, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5 }}
                    className="relative flex flex-col md:flex-row md:items-center"
                  >
                    {/* Center Circular Year Badge */}
                    <div className="absolute left-5 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-brand-red text-xs font-extrabold text-white shadow-md ring-4 ring-white md:left-1/2">
                      {milestone.year}
                    </div>

                    {/* Left Card Slot */}
                    <div
                      className={`pl-14 md:w-1/2 md:pl-0 ${
                        isLeft ? "md:pr-12 md:text-right" : "md:invisible"
                      }`}
                    >
                      {isLeft && (
                        <div className="rounded-xl border border-neutral-100 border-l-4 border-l-brand-red bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition hover:shadow-lg md:border-l md:border-r-4 md:border-r-brand-red">
                          <h3 className="text-lg font-bold text-brand-red">
                            {milestone.year} - {milestone.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                            {milestone.description}
                          </p>
                          <p className="mt-3 text-xs font-semibold text-neutral-500">
                            {milestone.meta}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right Card Slot */}
                    <div
                      className={`pl-14 md:w-1/2 md:pl-12 ${
                        !isLeft ? "block" : "hidden md:invisible md:block"
                      }`}
                    >
                      {!isLeft && (
                        <div className="rounded-xl border border-neutral-100 border-l-4 border-l-brand-red bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition hover:shadow-lg">
                          <h3 className="text-lg font-bold text-brand-red">
                            {milestone.year} - {milestone.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                            {milestone.description}
                          </p>
                          <p className="mt-3 text-xs font-semibold text-neutral-500">
                            {milestone.meta}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-red-dark"
            >
              Partner With SA Coro Pack
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}