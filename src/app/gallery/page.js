"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  Camera,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  Maximize2,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import * as galleryModule from "@/data/galleryData";
import { siteConfig } from "@/data/siteConfig";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

const rawGalleryItems =
  galleryModule.galleryData ||
  galleryModule.galleryItems ||
  Object.values(galleryModule).find(
    (val) => Array.isArray(val) && val.length > 0 && typeof val[0] === "object"
  ) ||
  [];

const galleryItems = rawGalleryItems.map((item, idx) => ({
  id: item.id ?? item.slug ?? `${item.title || "showcase"}-${idx}`,
  title:
    item.title || item.name || item.caption || `Packaging Showcase ${idx + 1}`,
  category: item.category || "Corrugated Boxes",
  image: item.image || item.src || item.url || "/images/hero/factory-hero.jpg",
  caption: item.caption || item.description || item.shortDesc || "",
}));

const exportedCategories =
  galleryModule.galleryCategories ||
  Object.values(galleryModule).find(
    (val) => Array.isArray(val) && val.length > 0 && typeof val[0] === "string"
  );

const galleryCategories =
  exportedCategories && exportedCategories.length > 0
    ? exportedCategories
    : ["All", ...Array.from(new Set(galleryItems.map((item) => item.category)))];

function getBentoClasses(idx, total) {
  if (total === 1) {
    return "sm:col-span-2 lg:col-span-12 h-[320px] sm:h-[420px] lg:h-[500px]";
  }

  if (total === 2) {
    return "sm:col-span-1 lg:col-span-6 h-[280px] sm:h-[340px] lg:h-[400px]";
  }

  if (total === 3) {
    if (idx === 0) {
      return "sm:col-span-2 lg:col-span-7 lg:row-span-2 h-[300px] sm:h-[380px] lg:h-[540px]";
    }
    return "sm:col-span-1 lg:col-span-5 h-[260px] sm:h-[290px] lg:h-[258px]";
  }

  if (total === 4) {
    const isWide = idx === 0 || idx === 3;
    return `${
      isWide ? "lg:col-span-7" : "lg:col-span-5"
    } h-[280px] sm:h-[330px] lg:h-[370px]`;
  }

  if (total === 5) {
    if (idx === 0) return "lg:col-span-7 h-[280px] sm:h-[340px] lg:h-[380px]";
    if (idx === 1) return "lg:col-span-5 h-[280px] sm:h-[340px] lg:h-[380px]";
    return "lg:col-span-4 h-[260px] sm:h-[300px] lg:h-[320px]";
  }

  if (total === 6) {
    if (idx === 0) return "lg:col-span-7 h-[280px] sm:h-[340px] lg:h-[380px]";
    if (idx === 1) return "lg:col-span-5 h-[280px] sm:h-[340px] lg:h-[380px]";
    if (idx === 2) return "lg:col-span-5 h-[280px] sm:h-[340px] lg:h-[380px]";
    if (idx === 3) return "lg:col-span-7 h-[280px] sm:h-[340px] lg:h-[380px]";
    return "lg:col-span-6 h-[280px] sm:h-[330px] lg:h-[360px]";
  }

  const remainder = total % 5;
  const isTrailingPair = remainder === 2 && idx >= total - 2;
  if (isTrailingPair) {
    return "lg:col-span-6 h-[280px] sm:h-[340px] lg:h-[370px]";
  }

  const isTrailingSingle = remainder === 1 && idx === total - 1;
  if (isTrailingSingle) {
    return "sm:col-span-2 lg:col-span-12 h-[300px] sm:h-[380px] lg:h-[420px]";
  }

  const blockIndex = Math.floor(idx / 5);
  const pos = idx % 5;
  const flipWide = blockIndex % 2 === 1;

  if (pos === 0) {
    return `${
      flipWide ? "lg:col-span-5" : "lg:col-span-7"
    } h-[280px] sm:h-[340px] lg:h-[380px]`;
  }
  if (pos === 1) {
    return `${
      flipWide ? "lg:col-span-7" : "lg:col-span-5"
    } h-[280px] sm:h-[340px] lg:h-[380px]`;
  }

  return "lg:col-span-4 h-[260px] sm:h-[300px] lg:h-[320px]";
}

export default function GalleryPage() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("bento");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [stickyTop, setStickyTop] = useState(98);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    const headerEl = document.querySelector("header");
    if (!headerEl) return;

    const updateOffset = () => {
      const height = Math.floor(headerEl.getBoundingClientRect().height);
      if (height > 0) {
        setStickyTop(Math.max(0, height - 1));
      }
    };

    updateOffset();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateOffset);
      observer.observe(headerEl);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { All: galleryItems.length };
    for (const cat of galleryCategories) {
      if (cat !== "All") {
        counts[cat] = galleryItems.filter(
          (item) => item.category === cat
        ).length;
      }
    }
    return counts;
  }, []);

  const productLineCount = useMemo(
    () => galleryCategories.filter((cat) => cat !== "All").length,
    []
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const heroSpecs = [
    {
      icon: Camera,
      value: String(galleryItems.length).padStart(2, "0"),
      label: "Curated Visuals",
    },
    {
      icon: Layers,
      value: String(productLineCount).padStart(2, "0"),
      label: "Packaging Product Lines",
    },
    {
      icon: Award,
      value: "ISO 9001",
      label: "Certified Print & Board QA",
    },
    {
      icon: ShieldCheck,
      value: "3–7 Ply",
      label: "Custom Dimensions & Grades",
    },
  ];

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
  };

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handleNextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleCloseLightbox();
      if (e.key === "ArrowLeft") handlePrevLightbox();
      if (e.key === "ArrowRight") handleNextLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    lightboxIndex,
    handleCloseLightbox,
    handlePrevLightbox,
    handleNextLightbox,
  ]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="bg-white">
      <section
        ref={heroRef}
        className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-[#14171a] text-white sm:min-h-[440px]"
      >
        <motion.img
          src="/images/hero/factory-hero.jpg"
          alt="SA Coro Pack Packaging Showcase"
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroImageY, scale: heroImageScale }
          }
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14171a]/95 via-[#14171a]/78 to-[#14171a]/48" />

        <div className="relative z-10 flex flex-1 items-center py-14 sm:py-16">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_SMOOTH }}
                className="lg:col-span-8"
              >
                <div className="inline-flex items-center gap-2.5 border-l-2 border-red-500 pl-3">
                  <span className="text-xs font-bold tracking-[0.2em] text-neutral-300 uppercase">
                    Showcase · Visual Archive
                  </span>
                </div>

                <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                  Gallery
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Explore our packaging craft: corrugated boxes, industrial
                  tapes, custom prints, and logistics packaging in action.
                </p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_SMOOTH }}
                className="lg:col-span-4 lg:flex lg:justify-end"
              >
                <div className="inline-flex items-center gap-3.5 rounded-lg border border-white/15 bg-black/45 px-5 py-4 backdrop-blur-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-red text-white">
                    <Camera className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] text-white uppercase">
                      High-Resolution Inspection
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      Click any visual to inspect finish &amp; print detail
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 bg-[#14171a]/95">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-2 divide-y divide-white/10 md:grid-cols-4 md:divide-x md:divide-y-0">
              {heroSpecs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="flex items-center gap-3.5 px-5 py-4.5 sm:px-7 sm:py-5"
                  >
                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-red-400 sm:flex">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xl font-extrabold tracking-tight tabular-nums text-white sm:text-2xl">
                        {spec.value}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-neutral-400">
                        {spec.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="relative">
        <div
          style={{ top: `${stickyTop}px` }}
          className="border-b border-neutral-200 bg-white/95 backdrop-blur-md lg:sticky lg:z-30"
        >
          <div className="w-full px-4 py-3.5 sm:px-6 lg:px-10">
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label="Gallery Categories"
                className="flex items-center gap-2 overflow-x-auto pb-1 sm:overflow-visible sm:pb-0"
              >
                {galleryCategories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  const count = categoryCounts[cat] ?? 0;

                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategorySelect(cat)}
                      className={`relative inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "text-white"
                          : "border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:text-brand-charcoal"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeGalleryTab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-lg bg-brand-red shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                      <span
                        className={`relative z-10 rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-neutral-100 text-neutral-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="text-xs font-semibold tabular-nums text-neutral-500">
                  {filteredItems.length}{" "}
                  {filteredItems.length === 1 ? "visual" : "visuals"}
                </span>

                <div
                  className="inline-flex items-center rounded-lg border border-neutral-200 bg-[#f8f8f9] p-1"
                  role="group"
                  aria-label="Gallery layout mode"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("bento")}
                    aria-label="Editorial showcase view"
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      viewMode === "bento"
                        ? "bg-white text-brand-charcoal shadow-2xs"
                        : "text-neutral-500 hover:text-brand-charcoal"
                    }`}
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Showcase</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-label="Uniform grid view"
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      viewMode === "grid"
                        ? "bg-white text-brand-charcoal shadow-2xs"
                        : "text-neutral-500 hover:text-brand-charcoal"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Grid</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="bg-[#f7f7f8] py-12 lg:py-16">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <div className="mb-8 flex flex-col justify-between gap-2 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Craft &amp; Production Finish
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                  {selectedCategory === "All"
                    ? "Complete Visual Showcase"
                    : selectedCategory}
                </h2>
              </div>
              <p className="text-xs font-medium text-neutral-500 sm:text-sm">
                Select any photograph to open full-screen inspection
              </p>
            </div>

            {viewMode === "bento" ? (
              <motion.div
                key={`bento-${selectedCategory}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12"
              >
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item, idx) => (
                    <motion.figure
                      key={item.id}
                      layout="position"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{
                        duration: 0.36,
                        delay: Math.min((idx % 6) * 0.035, 0.18),
                        ease: EASE_SMOOTH,
                      }}
                      onClick={() => setLightboxIndex(idx)}
                      className={`group relative cursor-pointer overflow-hidden rounded-xl border border-neutral-200/80 bg-[#14171a] shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(0,0,0,0.14)] ${getBentoClasses(
                        idx,
                        filteredItems.length
                      )}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14171a]/88 via-[#14171a]/22 to-black/15 transition-opacity duration-300 group-hover:from-[#14171a]/92" />

                      <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                        <span className="rounded-md border border-white/15 bg-[#14171a]/78 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                          {item.category}
                        </span>

                        <span className="flex h-9 w-9 translate-y-1 items-center justify-center rounded-md border border-white/25 bg-[#14171a]/75 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:border-brand-red group-hover:bg-brand-red group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </div>

                      <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                        <div className="flex items-end justify-between gap-4">
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold tracking-[0.18em] text-red-400 uppercase tabular-nums">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <h3 className="mt-1 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                              {item.title}
                            </h3>
                            {item.caption && (
                              <p className="mt-1 line-clamp-1 text-xs text-neutral-300">
                                {item.caption}
                              </p>
                            )}
                          </div>

                          <span className="hidden shrink-0 items-center gap-1 text-xs font-semibold text-neutral-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inline-flex">
                            Inspect
                            <ArrowRight className="h-3.5 w-3.5 text-red-400" />
                          </span>
                        </div>
                      </figcaption>

                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-red-500 transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </motion.figure>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${selectedCategory}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredItems.map((item, idx) => (
                  <motion.figure
                    key={item.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min((idx % 6) * 0.035, 0.18),
                      ease: EASE_SMOOTH,
                    }}
                    onClick={() => setLightboxIndex(idx)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-[#14171a]/78 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                        {item.category}
                      </span>
                      <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-md bg-brand-red text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <figcaption className="flex items-center justify-between gap-3 p-5">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold tracking-[0.14em] text-brand-red uppercase">
                          {item.category}
                        </p>
                        <h3 className="mt-0.5 truncate text-base font-extrabold text-brand-charcoal transition-colors group-hover:text-brand-red">
                          {item.title}
                        </h3>
                      </div>
                      <span className="text-xs font-bold tabular-nums text-neutral-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </figcaption>
                  </motion.figure>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </div>

      <section className="border-t border-neutral-200 bg-white py-14 lg:py-16">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.48, ease: EASE_SMOOTH }}
            className="relative overflow-hidden rounded-xl border border-neutral-800 bg-[#14171a] p-8 text-white sm:p-10 lg:p-12"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1.5 bg-brand-red"
            />
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.18em] text-red-400 uppercase">
                  Physical Samples &amp; Print Proofs
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Want to Inspect Our Board Quality &amp; Print Finish Firsthand?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Request physical carton samples, custom printed tape mockups,
                  or a plant-direct bulk quote from our Pune manufacturing unit.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
                >
                  Request Samples
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.officePhoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-brand-charcoal"
                >
                  <Phone className="h-4 w-4 text-red-400" />
                  <span>{siteConfig.officePhone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleCloseLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0e1114]/95 p-4 backdrop-blur-md sm:p-6 lg:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-brand-red px-2.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  {activeLightboxItem.category}
                </span>
                <span className="text-xs font-bold tabular-nums text-neutral-400">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredItems.length).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="Close inspection view"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition hover:border-white hover:bg-white hover:text-brand-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            >
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrevLightbox}
                  aria-label="Previous image"
                  className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/60 text-white backdrop-blur-xs transition hover:border-brand-red hover:bg-brand-red sm:left-2"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeLightboxItem.id}
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                  className="max-h-[64vh] max-w-[90vw] rounded-xl border border-white/15 object-contain shadow-2xl sm:max-w-[78vw]"
                />
              </AnimatePresence>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextLightbox}
                  aria-label="Next image"
                  className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/60 text-white backdrop-blur-xs transition hover:border-brand-red hover:bg-brand-red sm:right-2"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-5xl rounded-xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm sm:p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-extrabold text-white sm:text-xl">
                    {activeLightboxItem.title}
                  </h3>
                  {activeLightboxItem.caption && (
                    <p className="mt-1 text-xs text-neutral-300 sm:text-sm">
                      {activeLightboxItem.caption}
                    </p>
                  )}
                </div>

                <Link
                  href={`/contact?product=${encodeURIComponent(
                    activeLightboxItem.title
                  )}`}
                  onClick={handleCloseLightbox}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-red-dark sm:text-sm"
                >
                  Request Similar Packaging
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {filteredItems.length > 1 && (
                <div className="mt-4 flex items-center gap-2 overflow-x-auto border-t border-white/10 pt-3.5 pb-0.5">
                  {filteredItems.map((thumb, tIdx) => (
                    <button
                      key={`thumb-${thumb.id}`}
                      type="button"
                      onClick={() => setLightboxIndex(tIdx)}
                      aria-label={`Inspect ${thumb.title}`}
                      className={`h-12 w-18 shrink-0 overflow-hidden rounded-md border-2 transition ${
                        tIdx === lightboxIndex
                          ? "border-red-500 opacity-100"
                          : "border-transparent opacity-50 hover:opacity-85"
                      }`}
                    >
                      <img
                        src={thumb.image}
                        alt={thumb.title}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}