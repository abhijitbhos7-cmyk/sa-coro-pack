"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { Search, ArrowRight, ChevronDown, X } from "lucide-react";
import { productsData, productCategories } from "@/data/productsData";

function resolveCategory(paramValue) {
  if (!paramValue) return "Corrugated Boxes";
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
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const categoryParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(() =>
    resolveCategory(categoryParam)
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(resolveCategory(categoryParam));
    }
  }, [categoryParam]);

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

  const filteredProducts = productsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.shortDesc.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const sidebarProducts = productsData.filter(
    (p) => selectedCategory === "All" || p.category === selectedCategory
  );

  return (
    <div className="bg-white">
      <section className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-brand-charcoal px-4 py-20 text-center text-white sm:min-h-[400px] sm:px-6 lg:px-10">
        <motion.img
          src="/images/products/universal-box.jpg"
          alt="SA Coro Pack Packaging Products"
          initial={{ scale: 1 }}
          animate={{ scale: 1.12 }}
          transition={{ duration: 8, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <p className="text-xs font-bold tracking-[0.24em] text-neutral-300 uppercase">
            EXPLORE
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Our Products
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-200 sm:text-base">
            Corrugated boxes, industrial tapes and protective rolls engineered
            for reliable packaging.
          </p>
        </motion.div>
      </section>

      <section className="bg-[#f7f7f8] py-12 lg:py-16">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="sticky top-28 rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                <h2 className="text-xl font-extrabold text-brand-red">
                  Categories
                </h2>

                <div className="relative mt-5">
                  <select
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    aria-label="Select Product Category"
                    className="w-full appearance-none rounded-xl border border-neutral-200 bg-white py-3 pr-10 pl-4 text-sm font-medium text-neutral-700 shadow-2xs transition focus:border-brand-red focus:outline-none"
                  >
                    {productCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                </div>

                <ul className="mt-5 max-h-[420px] space-y-1 overflow-y-auto border-t border-neutral-100 pt-4 pr-1">
                  {sidebarProducts.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/products/${item.slug}`}
                        className="block rounded-lg px-3 py-2.5 text-sm font-normal text-neutral-600 transition hover:bg-red-50/70 hover:font-medium hover:text-brand-red"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-neutral-500 uppercase">
                    EXPLORE
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-3">
                    <h2 className="text-3xl font-extrabold text-brand-charcoal">
                      {selectedCategory === "All"
                        ? "All Products"
                        : selectedCategory}
                    </h2>
                    <span className="text-sm font-medium text-neutral-500">
                      ({filteredProducts.length}{" "}
                      {filteredProducts.length === 1 ? "item" : "items"})
                    </span>
                  </div>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search boxes, tapes, rolls..."
                    className="w-full rounded-full border border-neutral-300 bg-white py-2.5 pr-9 pl-10 text-sm focus:border-brand-red focus:outline-none"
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
              </div>

              <div className="mb-8 flex flex-wrap items-center gap-2">
                {productCategories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                        isActive
                          ? "border-brand-red bg-brand-red text-white shadow-xs"
                          : "border-neutral-200 bg-white text-neutral-700 hover:border-brand-red/40 hover:text-brand-red"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="rounded-2xl border border-neutral-200 bg-white p-12 text-center">
                  <p className="text-base font-medium text-neutral-700">
                    No products matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleCategoryChange("All");
                      setSearchQuery("");
                    }}
                    className="mt-4 rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-red-dark"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product, idx) => (
                    <motion.div
                      key={product.slug}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xs transition duration-300 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-[0_16px_36px_rgba(139,0,0,0.1)]"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                          <img
                            src={product.image}
                            alt={product.name}
                            onError={(e) => {
                              e.currentTarget.src = product.fallbackImage;
                            }}
                            className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                          />
                          <svg
                            viewBox="0 0 100 20"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-[1px] left-0 z-10 h-7 w-full"
                          >
                            <polygon
                              points="0,16.5 100,0 100,3.5 0,20"
                              fill="currentColor"
                              className="text-brand-red transition-colors duration-300 group-hover:text-brand-red-dark"
                            />
                            <polygon
                              points="0,19.6 100,3.1 100,21 0,21"
                              fill="#ffffff"
                            />
                          </svg>
                        </div>

                        <div className="flex flex-1 flex-col px-5 pt-3 pb-5">
                          <span className="text-xs font-bold text-brand-red">
                            {product.category}
                          </span>
                          <h3 className="mt-1 text-base font-bold text-brand-charcoal transition group-hover:text-brand-red">
                            {product.name}
                          </h3>
                          <p className="mt-1.5 flex-1 text-xs leading-relaxed text-neutral-600">
                            {product.shortDesc}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red">
                            View Details
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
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