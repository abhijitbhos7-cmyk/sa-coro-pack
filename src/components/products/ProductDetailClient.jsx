"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Layers,
  Maximize2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import QuoteForm from "@/components/forms/QuoteForm";
import { siteConfig } from "@/data/siteConfig";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

const ASSURANCE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015 QA",
    subtitle: "ECT, burst & moisture verified",
  },
  {
    icon: Layers,
    title: "Custom Engineered",
    subtitle: "Dimensions, ply & brand print",
  },
  {
    icon: Truck,
    title: "Pune Plant Dispatch",
    subtitle: "Reliable B2B bulk lead times",
  },
];

function getWhatsAppDigits() {
  const raw =
    siteConfig?.whatsappNumber || siteConfig?.officePhone || "918805282837";
  const digits = String(raw).replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits || "918805282837";
}

export default function ProductDetailClient({ product, relatedProducts = [] }) {
  const prefersReducedMotion = useReducedMotion();
  const [imageSrc, setImageSrc] = useState(product.image);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setImageSrc(product.image);
  }, [product.image]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isLightboxOpen]);

  const officePhone = siteConfig?.officePhone || "+91 8805282837";
  const officePhoneHref = siteConfig?.officePhoneHref || "tel:+918805282837";
  const hours =
    siteConfig?.hours || "Mon - Sat: 8:00 AM – 8:00 PM (Thursday Closed)";

  const whatsappDirectHref = `https://wa.me/${getWhatsAppDigits()}?text=${encodeURIComponent(
    `Hello SA Coro Pack, I would like a quote and technical details for ${product.name} (${product.category}).`
  )}`;

  const features = Array.isArray(product.features) ? product.features : [];
  const specsEntries =
    product.specs && typeof product.specs === "object"
      ? Object.entries(product.specs)
      : [];

  const handleImageError = () => {
    if (product.fallbackImage && imageSrc !== product.fallbackImage) {
      setImageSrc(product.fallbackImage);
    }
  };

  return (
    <div className="bg-white">
      <section className="border-b border-white/10 bg-[#14171a] text-white">
        <div className="w-full site-px py-4 sm:py-6 lg:py-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs leading-relaxed text-neutral-400"
            >
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" />
              <Link href="/products" className="transition hover:text-white">
                Products
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" />
              <Link
                href={`/products?category=${encodeURIComponent(
                  product.category
                )}`}
                className="transition hover:text-white"
              >
                {product.category}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" />
              <span className="font-semibold text-white">{product.name}</span>
            </nav>

            <Link
              href={`/products?category=${encodeURIComponent(
                product.category
              )}`}
              className="inline-flex w-fit shrink-0 items-center gap-1.5 text-xs font-semibold text-neutral-300 transition hover:text-red-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {product.category}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-12 lg:py-16">
        <div className="w-full site-px">
          <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="lg:sticky lg:top-32 lg:col-span-6"
            >
              <div
                onClick={() => setIsLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsLightboxOpen(true);
                  }
                }}
                aria-label={`Inspect full image of ${product.name}`}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-[0_12px_36px_rgba(0,0,0,0.06)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={product.name}
                    onError={handleImageError}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-[#14171a]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md sm:top-4 sm:left-4 sm:px-3 sm:text-xs">
                  {product.category}
                </span>

                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#14171a]/80 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition group-hover:border-brand-red group-hover:bg-brand-red sm:right-4 sm:bottom-4 sm:px-3 sm:text-xs">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Inspect Finish
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3">
                {ASSURANCE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 rounded-xl border border-neutral-200/90 bg-[#f8f8f9] p-3.5 sm:block sm:p-4"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-brand-red" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-brand-charcoal sm:mt-2.5">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-neutral-500">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EASE_SMOOTH }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 border-l-2 border-brand-red pl-3">
                <span className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  {product.category}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-brand-charcoal sm:text-4xl lg:text-[42px]">
                {product.name}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base">
                {product.shortDesc}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 border-y border-neutral-200 py-5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href="#product-quote"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-red-dark sm:w-auto"
                >
                  Request Custom Quote
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-brand-charcoal transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  WhatsApp Inquiry
                </a>

                <a
                  href={officePhoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-[#f8f8f9] px-4 py-3 text-sm font-semibold text-brand-charcoal transition hover:border-brand-red hover:text-brand-red sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span className="tabular-nums">{officePhone}</span>
                </a>
              </div>

              {features.length > 0 && (
                <div className="mt-7 sm:mt-8">
                  <h2 className="text-xs font-bold tracking-[0.18em] text-brand-charcoal uppercase">
                    Key Features
                  </h2>
                  <ul className="mt-3.5 grid gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">
                    {features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 rounded-lg border border-neutral-200/80 bg-[#fafafa] px-3.5 py-3 text-sm text-neutral-700 sm:px-4"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {specsEntries.length > 0 && (
                <div className="mt-8 sm:mt-9">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-bold tracking-[0.18em] text-brand-charcoal uppercase">
                      Technical Specifications
                    </h2>
                    <span className="text-[11px] font-semibold text-neutral-500">
                      Customizable on Request
                    </span>
                  </div>

                  <div className="mt-3.5 overflow-hidden rounded-xl border border-neutral-200">
                    <table className="w-full table-fixed text-left text-sm">
                      <tbody className="divide-y divide-neutral-200">
                        {specsEntries.map(([key, value]) => (
                          <tr
                            key={key}
                            className="transition-colors hover:bg-[#fafafa]"
                          >
                            <th className="w-[42%] bg-[#f7f7f8] px-3.5 py-3 align-top text-[11px] font-bold tracking-wide break-words text-brand-charcoal uppercase sm:w-1/3 sm:px-5 sm:py-3.5 sm:text-xs">
                              {key}
                            </th>
                            <td className="px-3.5 py-3 align-top text-xs break-words text-neutral-700 sm:px-5 sm:py-3.5 sm:text-sm">
                              {value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="product-quote"
        className="scroll-mt-28 border-y border-neutral-200 bg-[#f7f7f8] py-10 sm:py-14 lg:py-20"
      >
        <div className="w-full site-px">
          <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-neutral-800 bg-[#14171a] p-5 text-white shadow-[0_16px_40px_rgba(0,0,0,0.14)] sm:p-8 lg:col-span-5 lg:p-9">
              <div>
                <div className="inline-flex items-center gap-2 border-l-2 border-red-500 pl-3">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-red-400 uppercase">
                    Direct Plant Quotation
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
                  Request Pricing &amp; Samples for {product.name}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  Tell us your required box dimensions, ply/thickness, printing
                  preference, and order volume for a fast, plant-direct B2B
                  quotation from Pune.
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 sm:mt-7 sm:pt-6">
                  <p className="text-[11px] font-bold tracking-[0.16em] text-neutral-400 uppercase">
                    What Helps Us Quote Faster
                  </p>
                  <ul className="space-y-2.5 text-sm text-neutral-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>Internal or external dimensions (L × W × H)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>Product weight load &amp; stacking conditions</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>Order quantity &amp; recurring monthly schedule</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-5 sm:mt-8 sm:pt-6">
                <div className="flex items-center gap-3 text-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-red text-white">
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-white">
                      ISO 9001:2015 Certified Facility
                    </p>
                    <p className="text-xs text-neutral-400">
                      Uruli Devachi, Pune · Est. 2005
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-neutral-300">
                  <a
                    href={officePhoneHref}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-3 py-2 font-semibold text-white transition hover:border-brand-red hover:bg-brand-red"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-red-400" />
                    <span className="tabular-nums">{officePhone}</span>
                  </a>
                  <span className="inline-flex items-start gap-1.5 text-neutral-400">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" />
                    <span>{hours}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex lg:col-span-7">
              <QuoteForm defaultProduct={product.name} />
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="bg-white py-10 sm:py-14 lg:py-20">
          <div className="w-full site-px">
            <div className="mb-7 flex flex-col justify-between gap-3 border-b border-neutral-200 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:gap-4 sm:pb-6">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Continue Exploring
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                  Related Packaging Solutions
                </h2>
              </div>

              <Link
                href={`/products?category=${encodeURIComponent(
                  product.category
                )}`}
                className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-red transition hover:text-brand-red-dark"
              >
                View All {product.category}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        if (item.fallbackImage) {
                          e.currentTarget.src = item.fallbackImage;
                        }
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-[#14171a]/78 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="text-base font-extrabold text-brand-charcoal transition-colors group-hover:text-brand-red">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-neutral-600">
                      {item.shortDesc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-charcoal transition-colors group-hover:text-brand-red">
                      View Details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0e1114]/95 p-3 backdrop-blur-md sm:p-6 lg:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className="shrink-0 rounded-md bg-brand-red px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase sm:text-xs">
                  {product.category}
                </span>
                <span className="truncate text-xs font-bold text-white sm:text-sm">
                  {product.name}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close image preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition hover:border-white hover:bg-white hover:text-brand-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="my-4 flex flex-1 items-center justify-center overflow-hidden"
            >
              <motion.img
                src={imageSrc}
                alt={product.name}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                className="max-h-[76vh] max-w-[94vw] rounded-xl border border-white/15 object-contain shadow-2xl sm:max-h-[78vh] sm:max-w-[90vw]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}