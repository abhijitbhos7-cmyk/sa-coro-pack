"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Factory,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Phone,
  RefreshCw,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { aboutPageData } from "@/data/homeData";
import { siteConfig } from "@/data/siteConfig";

const processImages = [
  "/images/industries/ecommerce.jpg",
  "/images/products/flat-boxes.jpg",
  "/images/industries/pharma.jpg",
  "/images/products/heavy-duty-boxes.jpg",
];

const heroStats = [
  { value: "20+", label: "Years of Experience" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "500+", label: "Customer Served" },
  { value: "520+", label: "Projects Completed" },
];

const officeSlides = [
  {
    src: "/images/hero/factory-hero.jpg",
    alt: "SA Coro Pack Production & Operations",
    caption: "Automated Corrugation & Operations Floor",
  },
  {
    src: "/images/industries/electronics.jpg",
    alt: "SA Coro Pack Packaging Precision",
    caption: "Precision Fitments & Custom Engineering",
  },
  {
    src: "/images/industries/pharma.jpg",
    alt: "SA Coro Pack Quality Workspace",
    caption: "ISO 9001:2015 Quality Inspection Standards",
  },
];

const qualitySpecs = [
  { label: "Board Strength", detail: "ECT & Burst Verified" },
  { label: "Climate Resistance", detail: "Moisture & Heat Safe" },
  { label: "Material Standard", detail: "100% Recyclable Kraft" },
  { label: "Finish Options", detail: "Custom Sizing & Print" },
];

const visionTags = [
  "Circular Materials",
  "Robust Engineering",
  "Brand-Ready Finishes",
  "Regional Supply",
  "Cost-Efficient Innovation",
];

const missionPillars = [
  "SKU & Flute Engineering",
  "ECT & Burst QA",
  "Tracked Plant Dispatch",
];

const valueIcons = {
  Adaptable: RefreshCw,
  "Customer-Centric": HeartHandshake,
  Excellence: Award,
  Integrity: Scale,
  Sustainability: Leaf,
};

const legacyMetricsByYear = {
  "2005": {
    capacityText: "30 Tons",
    capacityPct: 12,
    workersText: "20 Workers",
    workersPct: 40,
  },
  "2010": {
    capacityText: "100 Tons",
    capacityPct: 30,
    workersText: "30 Workers",
    workersPct: 60,
  },
  "2015": {
    capacityText: "150 Tons",
    capacityPct: 44,
    workersText: "30 Workers",
    workersPct: 60,
  },
  "2020": {
    capacityText: "210 Tons",
    capacityPct: 62,
    workersText: "35 Workers",
    workersPct: 70,
  },
  "2024": {
    capacityText: "300–350 Tons",
    capacityPct: 92,
    workersText: "45–50 Workers",
    workersPct: 96,
  },
  "2025": {
    capacityText: "300–350 Tons",
    capacityPct: 100,
    workersText: "45–50 Workers",
    workersPct: 100,
  },
};

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

const SPLIT_CLIPS = {
  neutral: {
    wedge: "polygon(0% 0%, 53% 0%, 47% 100%, 0% 100%)",
    seam: "polygon(52.75% 0%, 53.3% 0%, 47.3% 100%, 46.75% 100%)",
  },
  vision: {
    wedge: "polygon(0% 0%, 57% 0%, 51% 100%, 0% 100%)",
    seam: "polygon(56.75% 0%, 57.3% 0%, 51.3% 100%, 50.75% 100%)",
  },
  mission: {
    wedge: "polygon(0% 0%, 49% 0%, 43% 100%, 0% 100%)",
    seam: "polygon(48.75% 0%, 49.3% 0%, 43.3% 100%, 42.75% 100%)",
  },
};

function splitIntoParagraphs(items = []) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const midpoint = Math.ceil(items.length / 2);
  const first = items.slice(0, midpoint).join(" ");
  const second = items.slice(midpoint).join(" ");
  return second ? [first, second] : [first];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.48, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedMetricItem({ value, label, startCount }) {
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCount) return;

    const step = 5;
    const duration = 1500;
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
    <div className="bg-[#14171a] px-4 py-4 sm:px-6 sm:py-6 md:first:pl-0">
      <p className="text-2xl font-extrabold tracking-tight tabular-nums text-white sm:text-3xl lg:text-4xl">
        <span>{count}</span>
        <span className="text-red-500">{suffix}</span>
      </p>
      <p className="mt-1 text-xs font-medium tracking-wide text-neutral-400 sm:text-sm">
        {label}
      </p>
    </div>
  );
}

function VisionMissionSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSide, setActiveSide] = useState("neutral");

  const visionParagraphs = splitIntoParagraphs(aboutPageData.vision);
  const missionParagraphs = splitIntoParagraphs(aboutPageData.mission);
  const activeClip = SPLIT_CLIPS[activeSide] || SPLIT_CLIPS.neutral;

  const transitionConfig = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.65, ease: EASE_SMOOTH };

  return (
    <section className="border-y border-neutral-200 bg-[#f7f7f8]">
      <div className="w-full site-px pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
              Purpose &amp; Direction
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
              Our Vision &amp; Mission
            </h2>
            <p className="mt-3 text-sm text-neutral-600 sm:text-base">
              Driving reliable, sustainable packaging that strengthens supply
              chains and elevates brands.
            </p>
          </div>

          <div className="hidden items-center gap-1.5 rounded-lg border border-neutral-200 bg-white p-1 lg:inline-flex">
            {[
              { id: "vision", label: "Focus Vision" },
              { id: "neutral", label: "Split View" },
              { id: "mission", label: "Focus Mission" },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveSide(option.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeSide === option.id
                    ? "bg-[#14171a] text-white"
                    : "text-neutral-600 hover:text-brand-charcoal"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        onMouseLeave={() => setActiveSide("neutral")}
        className="relative w-full overflow-hidden border-t border-neutral-200 bg-[#14171a]"
      >
        <div className="hidden lg:block">
          <motion.img
            src="/images/hero/factory-hero.jpg"
            alt="SA Coro Pack Corrugated Box Manufacturing Line"
            animate={{
              scale:
                prefersReducedMotion || activeSide !== "mission" ? 1.02 : 1.07,
            }}
            transition={transitionConfig}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45 will-change-transform"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14171a]/88 via-[#14171a]/80 to-[#14171a]/72" />

          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ clipPath: activeClip.wedge }}
            transition={transitionConfig}
            className="pointer-events-none absolute inset-0 bg-white will-change-[clip-path]"
          />

          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ clipPath: activeClip.seam }}
            transition={transitionConfig}
            className="pointer-events-none absolute inset-0 bg-brand-red will-change-[clip-path]"
          />
        </div>

        <div className="relative z-10 w-full lg:px-16 xl:px-20">
          <div className="grid lg:min-h-[480px] lg:grid-cols-12 lg:items-center">
            <motion.div
              onMouseEnter={() => setActiveSide("vision")}
              onFocus={() => setActiveSide("vision")}
              tabIndex={0}
              animate={{
                opacity: activeSide === "mission" ? 0.72 : 1,
                x:
                  prefersReducedMotion
                    ? 0
                    : activeSide === "vision"
                    ? 6
                    : activeSide === "mission"
                    ? -4
                    : 0,
              }}
              transition={transitionConfig}
              className="bg-white px-5 py-10 outline-none sm:px-8 sm:py-14 lg:col-span-5 lg:bg-transparent lg:px-0 lg:py-16 lg:pr-4 xl:pr-6"
            >
              <p className="text-[11px] font-bold tracking-[0.2em] text-brand-red uppercase">
                01 / Long-Term Direction
              </p>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
                OUR VISION
              </h3>
              <span
                aria-hidden="true"
                className="mt-4 block h-[3px] w-12 bg-brand-red"
              />

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-700 sm:mt-6 sm:text-base sm:leading-7">
                {visionParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
                {visionTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-neutral-200 bg-[#f7f7f8] px-3 py-1.5 text-xs font-semibold text-brand-charcoal transition-colors hover:border-brand-red/40 hover:text-brand-red"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="relative h-7 w-full bg-[#14171a] lg:hidden">
              <svg
                viewBox="0 0 100 16"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full"
              >
                <polygon points="0,0 100,0 100,4 0,13" fill="#ffffff" />
                <polygon
                  points="0,12 100,3 100,6.5 0,15.5"
                  fill="currentColor"
                  className="text-brand-red"
                />
              </svg>
            </div>

            <motion.div
              onMouseEnter={() => setActiveSide("mission")}
              onFocus={() => setActiveSide("mission")}
              tabIndex={0}
              animate={{
                opacity: activeSide === "vision" ? 0.72 : 1,
                x:
                  prefersReducedMotion
                    ? 0
                    : activeSide === "mission"
                    ? -6
                    : activeSide === "vision"
                    ? 4
                    : 0,
              }}
              transition={transitionConfig}
              className="relative overflow-hidden bg-[#14171a] px-5 py-10 text-white outline-none sm:px-8 sm:py-14 lg:col-span-5 lg:col-start-8 lg:overflow-visible lg:bg-transparent lg:px-0 lg:py-16 lg:pl-4 xl:pl-6"
            >
              <img
                src="/images/hero/factory-hero.jpg"
                alt="SA Coro Pack Operations"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25 lg:hidden"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14171a]/90 via-[#14171a]/75 to-[#14171a]/80 lg:hidden" />

              <div className="relative z-10">
                <p className="text-[11px] font-bold tracking-[0.2em] text-red-400 uppercase">
                  02 / Daily Execution
                </p>
                <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  OUR MISSION
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-[3px] w-12 bg-brand-red"
                />

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-200 sm:mt-6 sm:text-base sm:leading-7">
                  {missionParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-[11px] font-bold tracking-[0.14em] text-neutral-300 uppercase sm:mt-7">
                  {missionPillars.map((pillar) => (
                    <span key={pillar} className="inline-flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ParallaxClosingCta() {
  const bannerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={bannerRef}
      className="relative overflow-hidden bg-[#14171a] py-14 sm:py-20 lg:py-24"
    >
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute -top-[12%] right-0 left-0 h-[124%] w-full will-change-transform"
      >
        <img
          src="/images/hero/factory-hero.jpg"
          alt="SA Coro Pack Industrial Packaging Production"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14171a]/80 via-[#14171a]/55 to-[#14171a]/30" />
      </motion.div>

      <div className="relative z-10 w-full site-px">
        <FadeIn>
          <div className="relative max-w-xl overflow-hidden rounded-xl border border-white/80 bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.32)] sm:p-10 lg:p-12">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1.5 bg-brand-red"
            />

            <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
              Partner With SA Coro Pack
            </p>
            <h2 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
              Let&apos;s Build Packaging That Protects, Promotes, and Performs.
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base">
              Connect with our Pune plant for custom corrugated box sizing,
              board-grade sampling, and dependable bulk B2B supply.
            </p>

            <div className="mt-6 flex flex-col gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pt-6">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-dark sm:w-auto"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={siteConfig.officePhoneHref}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:border-brand-red hover:text-brand-red sm:w-auto"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-red" />
                <span className="tabular-nums">{siteConfig.officePhone}</span>
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function AboutClient() {
  const heroRef = useRef(null);
  const metricsRef = useRef(null);
  const [startStats, setStartStats] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const timeline = aboutPageData.timeline || [];
  const [activeYearIdx, setActiveYearIdx] = useState(
    Math.max(0, timeline.length - 1)
  );

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % officeSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const officeIcons = [Lightbulb, Users, ShieldCheck];
  const activeMilestone = timeline[activeYearIdx] || timeline[0];
  const activeMetrics =
    (activeMilestone && legacyMetricsByYear[activeMilestone.year]) || {
      capacityText: "300–350 Tons",
      capacityPct: 100,
      workersText: "45–50 Workers",
      workersPct: 100,
    };

  const progressRatio =
    timeline.length > 1 ? (activeYearIdx / (timeline.length - 1)) * 100 : 100;

  return (
    <div className="bg-white">
      <section
        ref={heroRef}
        className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#14171a] text-white sm:min-h-[420px] lg:min-h-[440px]"
      >
        <motion.img
          src="/images/hero/factory-hero.jpg"
          alt="SA Coro Pack Packaging Solutions"
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14171a]/95 via-[#14171a]/75 to-[#14171a]/45" />

        <div className="relative z-10 flex flex-1 items-center py-12 sm:py-16">
          <div className="w-full site-px">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 border-l-2 border-red-500 pl-3">
                <span className="text-[11px] font-bold tracking-[0.18em] text-neutral-300 uppercase sm:text-xs sm:tracking-[0.2em]">
                  {aboutPageData.eyebrow}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                {aboutPageData.title}
              </h1>
            </div>
          </div>
        </div>

        <div
          ref={metricsRef}
          className="relative z-10 border-t border-white/10 bg-[#14171a]"
        >
          <div className="w-full site-px">
            <div className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
              {heroStats.map((stat) => (
                <AnimatedMetricItem
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  startCount={startStats}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="w-full site-px">
          <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                Our Heritage
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:mt-3 sm:text-3xl lg:text-4xl">
                About Us
              </h2>

              <p className="mt-5 text-base font-medium leading-relaxed text-neutral-800 sm:mt-6 sm:text-lg">
                For everyday since 2005, SA Coro Pack has been making the best
                packaging boxes. We help many types of businesses like FMCG,
                Pharma, Cosmetics, Cloth shops, Retail Shops, and Online
                sellers.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-base sm:leading-7">
                {aboutPageData.intro}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-neutral-200 pt-6 sm:mt-8 sm:grid-cols-2 sm:gap-6 sm:pt-7">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-neutral-400 uppercase">
                    Established
                  </p>
                  <p className="mt-1 text-base font-bold text-brand-charcoal sm:text-lg">
                    Pune, Maharashtra · 2005
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-neutral-400 uppercase">
                    Current Scale
                  </p>
                  <p className="mt-1 text-base font-bold text-brand-charcoal sm:text-lg">
                    300–350 Tons / Month
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/products/corrugated-boxes.jpg"
                    alt="SA Coro Pack Corrugated Boxes"
                    className="h-full w-full object-cover transition duration-700 hover:scale-103"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 bg-[#f8f8f9] px-4 py-3 text-xs text-neutral-600 sm:px-5 sm:py-3.5">
                  <span className="font-semibold text-brand-charcoal">
                    Precision Corrugated Cartons &amp; Industrial Box Lines
                  </span>
                  <span className="shrink-0 font-bold tracking-wider text-brand-red uppercase">
                    ISO 9001:2015
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.06}>
            <div className="mt-12 border-t border-neutral-200 pt-10 sm:mt-16 sm:pt-14 lg:mt-20 lg:pt-16">
              <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                    Material Engineering
                  </p>
                  <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:mt-3 sm:text-3xl">
                    Best Quality &amp; Eco-Friendly
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {aboutPageData.qualityCopy}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    We also care about nature. That is why we provide
                    sustainable and eco-friendly packaging solutions that are
                    good for the environment and also easy on your pocket.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid gap-5 sm:grid-cols-12 sm:gap-6">
                    <div className="overflow-hidden rounded-xl border border-neutral-200 sm:col-span-6">
                      <img
                        src="/images/products/mailer-boxes.jpg"
                        alt="Eco-Friendly Corrugated Packaging"
                        className="h-full max-h-[280px] min-h-[210px] w-full object-cover sm:max-h-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-[#f8f8f9] sm:col-span-6">
                      {qualitySpecs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex flex-col justify-center px-4 py-3.5 sm:px-5 sm:py-4"
                        >
                          <span className="text-[11px] font-bold tracking-[0.14em] text-neutral-400 uppercase">
                            {spec.label}
                          </span>
                          <span className="mt-0.5 text-sm font-bold text-brand-charcoal">
                            {spec.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-[#f7f7f8] py-12 sm:py-16 lg:py-24">
        <div className="w-full site-px">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:pb-8">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                Standardized Workflow
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
                Our Manufacturing Process
              </h2>
            </div>
            <p className="max-w-md text-sm text-neutral-600">
              Four engineered quality gates from your initial SKU specification
              through tracked plant dispatch.
            </p>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPageData.workProcess.map((item, idx) => (
              <FadeIn
                key={item.step}
                delay={idx * 0.05}
                className="flex bg-white"
              >
                <div className="group flex w-full flex-col p-5 transition-colors duration-300 hover:bg-[#fafafa] sm:p-6 xl:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-neutral-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-100 sm:mt-5">
                    <img
                      src={processImages[idx]}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-bold tracking-tight text-brand-charcoal transition-colors group-hover:text-brand-red sm:mt-6 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 sm:mt-2.5">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="w-full site-px">
          <div className="grid items-stretch gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="flex flex-col lg:col-span-7">
              <div className="relative min-h-[290px] flex-1 overflow-hidden rounded-xl border border-neutral-200 bg-[#14171a] sm:min-h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={slideIndex}
                    src={officeSlides[slideIndex].src}
                    alt={officeSlides[slideIndex].alt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-7">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-[0.18em] text-red-400 uppercase tabular-nums">
                        0{slideIndex + 1} / 0{officeSlides.length}
                      </p>
                      <p className="mt-1 text-sm font-bold text-white sm:text-lg">
                        {officeSlides[slideIndex].caption}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex(
                            (prev) =>
                              (prev - 1 + officeSlides.length) %
                              officeSlides.length
                          )
                        }
                        aria-label="Previous workspace photo"
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-white/25 bg-black/45 text-white backdrop-blur-xs transition hover:border-white hover:bg-white hover:text-brand-charcoal"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex((prev) => (prev + 1) % officeSlides.length)
                        }
                        aria-label="Next workspace photo"
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-white/25 bg-black/45 text-white backdrop-blur-xs transition hover:border-white hover:bg-white hover:text-brand-charcoal"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3.5 grid grid-cols-3 gap-2 sm:mt-4">
                    {officeSlides.map((slide, idx) => (
                      <button
                        key={slide.alt}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`View slide: ${slide.caption}`}
                        className="py-1 text-left"
                      >
                        <span
                          className={`block h-0.5 w-full transition-colors ${
                            slideIndex === idx ? "bg-red-500" : "bg-white/30"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Culture &amp; Operations
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
                  {aboutPageData.officeEnergy.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {aboutPageData.officeEnergy.subtitle}
                </p>

                <ul className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200 sm:mt-8">
                  {aboutPageData.officeEnergy.points.map((point, idx) => {
                    const Icon = officeIcons[idx] || ShieldCheck;
                    return (
                      <li
                        key={point}
                        className="flex items-start gap-3.5 py-4 sm:gap-4 sm:py-4.5"
                      >
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                        <div>
                          <span className="text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
                            0{idx + 1}
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-brand-charcoal sm:text-base">
                            {point}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <blockquote className="mt-7 border-l-2 border-brand-red pl-4 sm:mt-8 sm:pl-5">
                <p className="text-sm font-semibold leading-relaxed text-brand-charcoal italic sm:text-base">
                  &ldquo;{aboutPageData.officeEnergy.quote}&rdquo;
                </p>
              </blockquote>
            </FadeIn>
          </div>
        </div>
      </section>

      <VisionMissionSection />

      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="w-full site-px">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  What Defines Us
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
                  Core Values
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base">
                  Five operating principles guiding every carton we engineer,
                  every client timeline we commit to, and every ton of material
                  we process in Pune.
                </p>

                <div className="mt-6 border-t border-neutral-200 pt-5 sm:mt-7 sm:pt-6">
                  <p className="text-xs font-bold tracking-[0.14em] text-neutral-400 uppercase">
                    Quality Commitment
                  </p>
                  <p className="mt-1 text-sm font-semibold text-brand-charcoal">
                    Reliable. Renewable. Customizable.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2">
                {aboutPageData.coreValues.map((val, idx) => {
                  const Icon = valueIcons[val.title] || ShieldCheck;
                  const isFeaturedSpan = idx === aboutPageData.coreValues.length - 1;

                  return (
                    <FadeIn
                      key={val.title}
                      delay={idx * 0.04}
                      className={`flex bg-white ${
                        isFeaturedSpan ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div
                        className={`group flex w-full flex-col justify-between p-5 transition-colors duration-200 hover:bg-[#fafafa] sm:p-7 ${
                          isFeaturedSpan
                            ? "sm:flex-row sm:items-center sm:gap-10"
                            : ""
                        }`}
                      >
                        <div className={isFeaturedSpan ? "sm:w-5/12" : ""}>
                          <div className="flex items-center justify-between gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-[#f8f8f9] text-brand-red transition-colors group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="text-xs font-bold tabular-nums text-neutral-400">
                              0{idx + 1}
                            </span>
                          </div>
                          <h3 className="mt-4 text-base font-extrabold text-brand-charcoal transition-colors group-hover:text-brand-red sm:mt-5 sm:text-lg">
                            {val.title}
                          </h3>
                        </div>

                        <p
                          className={`mt-2 text-sm leading-relaxed text-neutral-600 sm:mt-2.5 ${
                            isFeaturedSpan ? "sm:mt-0 sm:w-7/12" : ""
                          }`}
                        >
                          {val.description}
                        </p>
                      </div>
                    </FadeIn>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-[#f7f7f8] py-12 sm:py-16 lg:py-24">
        <div className="w-full site-px">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                2005 – 2025 Growth Journey
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
                Our Legacy
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveYearIdx(
                    (prev) => (prev - 1 + timeline.length) % timeline.length
                  )
                }
                aria-label="Previous milestone"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-300 bg-white text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveYearIdx((prev) => (prev + 1) % timeline.length)
                }
                aria-label="Next milestone"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-300 bg-white text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative mt-8 sm:mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[19px] right-0 left-0 hidden h-[2px] bg-neutral-300 md:block"
            >
              <motion.div
                initial={false}
                animate={{ width: `${progressRatio}%` }}
                transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                className="h-full bg-brand-red"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-6 md:gap-4">
              {timeline.map((milestone, idx) => {
                const isActive = idx === activeYearIdx;
                const isReached = idx <= activeYearIdx;

                return (
                  <button
                    key={milestone.year}
                    type="button"
                    onClick={() => setActiveYearIdx(idx)}
                    className="group relative flex flex-col items-start text-left"
                  >
                    <div className="hidden items-center md:flex">
                      <span
                        className={`relative z-10 flex h-10 items-center justify-center rounded-full border px-3.5 text-xs font-extrabold tabular-nums transition-all ${
                          isActive
                            ? "border-brand-red bg-brand-red text-white shadow-sm"
                            : isReached
                            ? "border-brand-red bg-white text-brand-red"
                            : "border-neutral-300 bg-white text-neutral-600 group-hover:border-brand-red/60 group-hover:text-brand-charcoal"
                        }`}
                      >
                        {milestone.year}
                      </span>
                    </div>

                    <div
                      className={`h-full w-full rounded-lg border px-3 py-2.5 transition sm:px-3.5 md:mt-3 md:h-auto md:border-0 md:bg-transparent md:px-0 md:py-0 ${
                        isActive
                          ? "border-brand-red bg-brand-red text-white md:text-brand-charcoal"
                          : "border-neutral-200 bg-white text-brand-charcoal"
                      }`}
                    >
                      <span className="block text-xs font-extrabold tabular-nums md:hidden">
                        {milestone.year}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs leading-snug font-bold transition-colors md:mt-0 ${
                          isActive
                            ? "text-white md:text-brand-charcoal"
                            : "text-neutral-600 group-hover:text-brand-charcoal"
                        }`}
                      >
                        {milestone.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {activeMilestone && (
            <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.05)] sm:mt-8">
              <div className="grid lg:grid-cols-12">
                <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMilestone.year}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-2xl font-extrabold tracking-tight tabular-nums text-brand-red sm:text-4xl">
                          {activeMilestone.year}
                        </span>
                        <span className="h-5 w-px bg-neutral-300" />
                        <span className="text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">
                          Milestone 0{activeYearIdx + 1} of 0{timeline.length}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-xl font-extrabold text-brand-charcoal sm:mt-4 sm:text-3xl">
                        {activeMilestone.title}
                      </h3>

                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                        {activeMilestone.description}
                      </p>

                      <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-[#f8f8f9] px-3.5 py-2 text-xs font-bold text-brand-charcoal sm:mt-6">
                        <Factory className="h-4 w-4 shrink-0 text-brand-red" />
                        <span>{activeMilestone.meta}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-col justify-center bg-[#14171a] p-5 text-white sm:p-8 lg:col-span-5 lg:p-10">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-red-400 uppercase">
                    Plant Scale Snapshot
                  </p>
                  <p className="mt-1 text-base font-bold text-white sm:text-lg">
                    {activeMilestone.year} Production Benchmark
                  </p>

                  <div className="mt-6 space-y-5 sm:mt-7 sm:space-y-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 text-xs font-medium">
                        <span className="text-neutral-400">
                          Working Capacity
                        </span>
                        <span className="text-sm font-extrabold tabular-nums text-white">
                          {activeMetrics.capacityText}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
                        <motion.div
                          initial={false}
                          animate={{ width: `${activeMetrics.capacityPct}%` }}
                          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                          className="h-full rounded-full bg-red-500"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2 text-xs font-medium">
                        <span className="text-neutral-400">
                          Skilled Workforce
                        </span>
                        <span className="text-sm font-extrabold tabular-nums text-white">
                          {activeMetrics.workersText}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
                        <motion.div
                          initial={false}
                          animate={{ width: `${activeMetrics.workersPct}%` }}
                          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                          className="h-full rounded-full bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <ParallaxClosingCta />
    </div>
  );
}