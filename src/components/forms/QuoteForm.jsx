"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const PRODUCT_OPTIONS = [
  "Corrugated Boxes",
  "Printed & Heavy-Duty Cartons",
  "Industrial Tapes (BOPP / Paper / Printed)",
  "Packaging Rolls & Wraps",
  "Custom Die-Cut / Partitions",
  "Physical Samples / Bulk Contract",
];

const PLY_OPTIONS = [
  "3-Ply Corrugated",
  "5-Ply Corrugated",
  "7-Ply Heavy-Duty",
  "Tapes / Protective Rolls",
  "Need Technical Recommendation",
];

const PRINT_OPTIONS = [
  "Plain Kraft / Unprinted",
  "Single / Dual-Color Flexo Print",
  "Multi-Color Brand Printing",
  "Custom Branded BOPP Tape",
];

const NEXT_STEPS = [
  { num: "01", label: "Spec & Ply Review" },
  { num: "02", label: "Sample & Plant Quote" },
  { num: "03", label: "Scheduled Dispatch" },
];

function inferCategoryFromProduct(productName = "") {
  const lower = productName.toLowerCase();
  if (
    lower.includes("tape") ||
    lower.includes("bopp") ||
    lower.includes("masking")
  ) {
    return "Industrial Tapes (BOPP / Paper / Printed)";
  }
  if (
    lower.includes("roll") ||
    lower.includes("wrap") ||
    lower.includes("foam") ||
    lower.includes("bubble") ||
    lower.includes("strap")
  ) {
    return "Packaging Rolls & Wraps";
  }
  if (
    lower.includes("partition") ||
    lower.includes("tray") ||
    lower.includes("die")
  ) {
    return "Custom Die-Cut / Partitions";
  }
  if (lower.includes("heavy") || lower.includes("print")) {
    return "Printed & Heavy-Duty Cartons";
  }
  return "Corrugated Boxes";
}

function getWhatsAppDigits() {
  const raw =
    siteConfig?.whatsappNumber ||
    siteConfig?.officePhone ||
    "918805282837";
  const digits = String(raw).replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits || "918805282837";
}

function QuoteFormInner({ defaultProduct = "" }) {
  const searchParams = useSearchParams();
  const requestedProduct = searchParams.get("product") || defaultProduct || "";

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    product: requestedProduct
      ? inferCategoryFromProduct(requestedProduct)
      : "Corrugated Boxes",
    boardGrade: "3-Ply Corrugated",
    quantity: "",
    dimensions: "",
    printOption: "Plain Kraft / Unprinted",
    message: requestedProduct
      ? `Interested in ${requestedProduct}. Please share pricing, MOQ, and sampling timeline.`
      : "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!requestedProduct) return;
    setFormData((prev) => ({
      ...prev,
      product: inferCategoryFromProduct(requestedProduct),
      message:
        prev.message ||
        `Interested in ${requestedProduct}. Please share pricing, MOQ, and sampling timeline.`,
    }));
  }, [requestedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsAppHref = () => {
    const lines = [
      "Hello SA Coro Pack, I would like to request a B2B quote:",
      requestedProduct ? `Selected Item: ${requestedProduct}` : null,
      formData.fullName ? `Name: ${formData.fullName}` : null,
      formData.companyName ? `Company: ${formData.companyName}` : null,
      formData.phone ? `Phone: ${formData.phone}` : null,
      formData.email ? `Email: ${formData.email}` : null,
      `Product: ${formData.product}`,
      `Board / Grade: ${formData.boardGrade}`,
      formData.dimensions ? `Dimensions: ${formData.dimensions}` : null,
      `Print / Finish: ${formData.printOption}`,
      formData.quantity ? `Est. Quantity: ${formData.quantity}` : null,
      formData.message ? `Specs: ${formData.message}` : null,
    ].filter(Boolean);

    return `https://wa.me/${getWhatsAppDigits()}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      product: requestedProduct
        ? inferCategoryFromProduct(requestedProduct)
        : "Corrugated Boxes",
      boardGrade: "3-Ply Corrugated",
      quantity: "",
      dimensions: "",
      printOption: "Plain Kraft / Unprinted",
      message: requestedProduct
        ? `Interested in ${requestedProduct}. Please share pricing, MOQ, and sampling timeline.`
        : "",
    });
  };

  return (
    <div className="flex w-full flex-col rounded-xl border border-neutral-200/90 bg-white p-5 shadow-[0_10px_34px_rgba(0,0,0,0.05)] sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-100 pb-5 sm:gap-4 sm:pb-6">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
            Direct RFQ Form
          </p>
          <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-2xl lg:text-3xl">
            Request a Custom Quote
          </h2>
          <p className="mt-1.5 text-sm text-neutral-600 sm:mt-2">
            Fill out the form below for bulk orders, custom dimensions, or
            product samples.
          </p>
        </div>

        {requestedProduct && (
          <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-brand-red">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Selected: {requestedProduct}</span>
          </div>
        )}
      </div>

      {submitted ? (
        <div className="my-6 flex-1 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 sm:my-8 sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <div className="w-full flex-1">
              <h3 className="text-lg font-extrabold text-brand-charcoal">
                Quote Request Received
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
                Thank you,{" "}
                <span className="font-semibold">{formData.fullName}</span>. Our
                Pune packaging team has logged your inquiry for{" "}
                <span className="font-semibold">
                  {requestedProduct || formData.product}
                </span>{" "}
                and will respond shortly.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 sm:w-auto sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  Fast-Track on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-brand-charcoal transition hover:border-brand-red hover:text-brand-red sm:w-auto sm:text-sm"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Send Another Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 flex-1 space-y-4 sm:mt-6 sm:space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Full Name <span className="text-brand-red">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="companyName"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Company Name
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Your company"
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Email Address <span className="text-brand-red">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Phone Number <span className="text-brand-red">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98XXXXXXXX"
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            <div>
              <label
                htmlFor="product"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Product Requirement
              </label>
              <select
                id="product"
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition focus:border-brand-red focus:bg-white focus:outline-none sm:text-sm"
              >
                {PRODUCT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="boardGrade"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Board Ply / Type
              </label>
              <select
                id="boardGrade"
                name="boardGrade"
                value={formData.boardGrade}
                onChange={handleChange}
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition focus:border-brand-red focus:bg-white focus:outline-none sm:text-sm"
              >
                {PLY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 xl:col-span-1">
              <label
                htmlFor="quantity"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Est. Quantity
              </label>
              <input
                id="quantity"
                name="quantity"
                type="text"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="e.g. 2,000 units"
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label
                htmlFor="dimensions"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Box Dimensions (L × W × H)
              </label>
              <input
                id="dimensions"
                name="dimensions"
                type="text"
                value={formData.dimensions}
                onChange={handleChange}
                placeholder="e.g. 12 × 10 × 8 inches or mm"
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="printOption"
                className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
              >
                Printing / Finish
              </label>
              <select
                id="printOption"
                name="printOption"
                value={formData.printOption}
                onChange={handleChange}
                className="w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-2.5 text-base text-brand-charcoal transition focus:border-brand-red focus:bg-white focus:outline-none sm:text-sm"
              >
                {PRINT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-1.5 block text-xs font-bold tracking-wide text-brand-charcoal uppercase"
            >
              Specifications / Message <span className="text-brand-red">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Share weight load, delivery location, recurring monthly schedule, or custom die-cut requirements..."
              className="w-full resize-y rounded-lg border border-neutral-200 bg-[#fafafa] px-3.5 py-3 text-base leading-relaxed text-brand-charcoal transition placeholder:text-neutral-400 focus:border-brand-red focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
            />
          </div>

          <div className="grid gap-3 pt-1 sm:grid-cols-12">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-dark sm:col-span-7 sm:px-6"
            >
              <Send className="h-4 w-4 shrink-0" />
              Submit Inquiry
            </button>

            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3.5 text-sm font-semibold text-brand-charcoal transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 sm:col-span-5 sm:px-5"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600" />
              Send via WhatsApp
            </a>
          </div>
        </form>
      )}

      <div className="mt-6 border-t border-neutral-100 pt-5 sm:mt-7 sm:pt-6">
        <div className="mb-3.5 flex items-start gap-2 text-xs font-medium text-neutral-500 sm:mb-4 sm:items-center">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red sm:mt-0" />
          <span>
            Typical plant quotation turnaround within 1 business day (Mon–Sat).
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {NEXT_STEPS.map((step) => (
            <div
              key={step.num}
              className="flex items-center gap-2.5 rounded-lg border border-neutral-200/75 bg-[#f8f8f9] px-3 py-2.5 sm:px-3.5"
            >
              <span className="shrink-0 text-xs font-extrabold tabular-nums text-brand-red">
                {step.num}
              </span>
              <span className="text-xs leading-snug font-semibold text-brand-charcoal">
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function QuoteForm({ defaultProduct = "" }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[480px] w-full items-center justify-center rounded-xl border border-neutral-200 bg-white text-sm text-neutral-500 sm:min-h-[560px]">
          Loading quote form...
        </div>
      }
    >
      <QuoteFormInner defaultProduct={defaultProduct} />
    </Suspense>
  );
}