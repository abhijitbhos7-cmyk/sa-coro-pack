"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
  Layers,
  LayoutGrid,
  List,
  Package,
  Phone,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { productsData, productCategories } from "@/data/productsData";
import { siteConfig } from "@/data/siteConfig";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

function resolveCategory(paramValue) {
  if (!paramValue) {
    return productCategories.includes("Corrugated Boxes")
      ? "Corrugated Boxes"
      : "All";
  }

  const normalized = paramValue.trim().toLowerCase();

  const exactMatch = productCategories.find(
    (cat) => cat.toLowerCase() === normalized
  );
  if (exactMatch) return exactMatch;

  const partialMatch = productCategories.find(
    (cat) =>
      cat.toLowerCase().includes(normalized) ||
      normalized.includes(cat.toLowerCase())
  );
  return partialMatch || "All";
}

function ProductsCatalogContent() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const categoryParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(() =>
    resolveCategory(categoryParam)
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [stickyTop, setStickyTop] = useState(98);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(resolveCategory(categoryParam));
    }
  }, [categoryParam]);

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
    const counts = { All: productsData.length };
    for (const cat of productCategories) {
      if (cat !== "All") {
        counts[cat] = productsData.filter((p) => p.category === cat).length;
      }
    }
    return counts;
  }, []);

  const productLineCount = useMemo(
    () => productCategories.filter((cat) => cat !== "All").length,
    []
  );

  const heroSpecs = [
    {
      icon: Package,
      value: String(productsData.length).padStart(2, "0"),
      label: "Packaging SKUs",
    },
    {
      icon: Layers,
      value: String(productLineCount).padStart(2, "0"),
      label: "Core Product Lines",
    },
    {
      icon: ShieldCheck,
      value: "3–7 Ply",
      label: "Board Strength Grades",
    },
    {
      icon: Award,
      value: "ISO 9001",
      label: "ECT & Burst QA Verified",
    },
  ];

  const handleCategoryChange = (nextCategory) => {
    setSelectedCategory(nextCategory);

    const params = new URLSearchParams(searchParams.toString());
    if (nextCategory === "All") {
      params.delete("category");
    } else {
      params.set("category", nextCategory);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return productsData.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.shortDesc.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleImageFallback = (e, fallbackImage) => {
    e.currentTarget.onerror = null;
    if (fallbackImage) {
      e.currentTarget.src = fallbackImage;
    }
  };

  return (
    <div className="bg-white">
      <section
        ref={heroRef}
        className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-[#14171a] text-white sm:min-h-[440px]"
      >
        <motion.img
          src="/images/products/universal-box.jpg"
          alt="SA Coro Pack Packaging Products"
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
                    Product Catalog · Engineered Since 2005
                  </span>
                </div>

                <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                  Our Products
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Corrugated boxes, industrial tapes and protective rolls
                  engineered for reliable packaging.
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
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] text-white uppercase">
                      Custom Sizes &amp; Ply Grades
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      3-Ply, 5-Ply, 7-Ply · Fast Sampling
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
            <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Product Categories"
                className="flex items-center gap-2 overflow-x-auto pb-1 lg:overflow-visible lg:pb-0"
              >
                {productCategories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  const count = categoryCounts[cat] ?? 0;

                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(cat)}
                      className={`relative inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? "text-white"
                          : "border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:text-brand-charcoal"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeProductCategory"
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

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-72 sm:flex-none">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search boxes, tapes, rolls..."
                    aria-label="Search products"
                    className="w-full rounded-lg border border-neutral-200 bg-[#f8f8f9] py-2 pr-9 pl-10 text-sm text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 transition hover:text-brand-charcoal"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div
                  className="inline-flex items-center rounded-lg border border-neutral-200 bg-[#f8f8f9] p-1"
                  role="group"
                  aria-label="Layout view"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      viewMode === "grid"
                        ? "bg-white text-brand-charcoal shadow-2xs"
                        : "text-neutral-500 hover:text-brand-charcoal"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Grid</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="Index list view"
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      viewMode === "list"
                        ? "bg-white text-brand-charcoal shadow-2xs"
                        : "text-neutral-500 hover:text-brand-charcoal"
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Index</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="bg-[#f7f7f8] py-12 lg:py-16">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <div className="mb-8 flex flex-col justify-between gap-3 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Catalog Directory
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                  <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                    {selectedCategory === "All"
                      ? "Complete Packaging Range"
                      : selectedCategory}
                  </h2>
                  <span className="text-xs font-semibold tabular-nums text-neutral-500 sm:text-sm">
                    Showing {filteredProducts.length}{" "}
                    {filteredProducts.length === 1 ? "solution" : "solutions"}
                  </span>
                </div>
              </div>

              {(selectedCategory !== "All" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    handleCategoryChange("All");
                    setSearchQuery("");
                  }}
                  className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-neutral-600 transition hover:text-brand-red"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Show All Categories
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-xl border border-neutral-200 bg-white px-6 py-16 text-center"
              >
                <Layers className="mx-auto h-9 w-9 text-neutral-300" />
                <p className="mt-4 text-base font-bold text-brand-charcoal">
                  No products matched &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-1.5 text-sm text-neutral-500">
                  Try another keyword or reset filters to browse our complete
                  packaging catalog.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    handleCategoryChange("All");
                    setSearchQuery("");
                  }}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : viewMode === "grid" ? (
              <motion.div
                key={`grid-${selectedCategory}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, idx) => (
                    <motion.article
                      key={product.slug}
                      layout="position"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{
                        duration: 0.34,
                        delay: Math.min((idx % 8) * 0.03, 0.18),
                        ease: EASE_SMOOTH,
                      }}
                      className="group relative flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="relative block aspect-[4/3] w-full overflow-hidden bg-neutral-100"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          onError={(e) =>
                            handleImageFallback(e, product.fallbackImage)
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-[#14171a]/78 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                          {product.category}
                        </span>
                        <span className="absolute top-3 right-3 rounded-md bg-white/92 px-2 py-1 text-[11px] font-bold tabular-nums text-brand-charcoal backdrop-blur-xs">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </Link>

                      <div className="flex flex-1 flex-col p-5">
                        <Link
                          href={`/products/${product.slug}`}
                          className="block"
                        >
                          <h3 className="text-base font-extrabold tracking-tight text-brand-charcoal transition-colors group-hover:text-brand-red">
                            {product.name}
                          </h3>
                        </Link>

                        <p className="mt-2 flex-1 text-xs leading-relaxed text-neutral-600 sm:text-[13px]">
                          {product.shortDesc}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                          <Link
                            href={`/products/${product.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-charcoal transition-colors hover:text-brand-red"
                          >
                            View Details
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>

                          <Link
                            href={`/contact?product=${encodeURIComponent(
                              product.name
                            )}`}
                            className="rounded-md bg-neutral-100 px-2.5 py-1 text-[11px] font-bold text-neutral-700 transition-colors hover:bg-brand-red hover:text-white"
                          >
                            Get Quote
                          </Link>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="h-0.5 w-full origin-left scale-x-0 bg-brand-red transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key={`list-${selectedCategory}-${searchQuery}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                className="divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white"
              >
                {filteredProducts.map((product, idx) => (
                  <div
                    key={product.slug}
                    className="group flex flex-col gap-4 p-4 transition-colors hover:bg-[#fafafa] sm:flex-row sm:items-center sm:justify-between sm:p-5"
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span className="hidden w-7 shrink-0 text-xs font-bold tabular-nums text-neutral-400 md:block">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <Link
                        href={`/products/${product.slug}`}
                        className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          onError={(e) =>
                            handleImageFallback(e, product.fallbackImage)
                          }
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      <div className="min-w-0">
                        <span className="text-[11px] font-bold tracking-wider text-brand-red uppercase">
                          {product.category}
                        </span>
                        <Link
                          href={`/products/${product.slug}`}
                          className="block"
                        >
                          <h3 className="mt-0.5 text-base font-extrabold text-brand-charcoal transition-colors group-hover:text-brand-red">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="mt-1 line-clamp-1 text-xs text-neutral-600 sm:text-sm">
                          {product.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5 sm:pl-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
                      >
                        View Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/contact?product=${encodeURIComponent(
                          product.name
                        )}`}
                        className="inline-flex items-center rounded-md bg-brand-red px-3.5 py-2 text-xs font-bold text-white transition hover:bg-brand-red-dark"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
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
                  Custom Specifications
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Need Custom Box Dimensions, Printing, or Bulk Tape Supply?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Share your SKU dimensions, ply requirements, and monthly
                  volume for quick physical sampling and plant-direct B2B
                  pricing from Pune.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
                >
                  Request Custom Quote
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
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center bg-white text-sm text-neutral-500">
          Loading products...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}