"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";
import QuoteForm from "@/components/forms/QuoteForm";
import { siteConfig } from "@/data/siteConfig";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

const FALLBACK_ADDRESS =
  "Sr No 188/5, Wadki - Uruli Devachi Road, Near Laxman Weight Bridge, Uruli Devachi, Pune - 412308";
const FALLBACK_PHONE = "+91 8805282837";
const FALLBACK_PHONE_HREF = "tel:+918805282837";
const FALLBACK_EMAILS = ["sacoropack@gmail.com", "md.sacoropack@gmail.com"];
const FALLBACK_HOURS = "Mon - Sat: 8:00 AM – 8:00 PM (Thursday Closed)";

const MANAGEMENT_CONTACTS = [
  {
    name: "Anil L Tokale",
    role: "Managing Director",
    phones: [{ label: "+91 9423554364", href: "tel:+919423554364" }],
  },
  {
    name: "Omkar A Tokale",
    role: "Managing Director",
    phones: [
      { label: "+91 9356776679", href: "tel:+919356776679" },
      { label: "+91 9689022038", href: "tel:+919689022038" },
    ],
  },
];

export default function ContactClient() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [copiedField, setCopiedField] = useState(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.06]);

  const address = siteConfig?.address || FALLBACK_ADDRESS;
  const officePhone = siteConfig?.officePhone || FALLBACK_PHONE;
  const officePhoneHref = siteConfig?.officePhoneHref || FALLBACK_PHONE_HREF;
  const emails =
    Array.isArray(siteConfig?.emails) && siteConfig.emails.length > 0
      ? siteConfig.emails
      : FALLBACK_EMAILS;
  const hours = siteConfig?.hours || FALLBACK_HOURS;

  const mapQuery = encodeURIComponent(`SA Coro Pack, ${address}`);
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div className="bg-white">
      <section
        ref={heroRef}
        className="relative flex min-h-[240px] flex-col justify-center overflow-hidden bg-[#14171a] text-white sm:min-h-[290px]"
      >
        <motion.img
          src="/images/hero/factory-hero.jpg"
          alt="SA Coro Pack Manufacturing Facility in Pune"
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroImageY, scale: heroImageScale }
          }
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14171a]/95 via-[#14171a]/80 to-[#14171a]/50" />

        <div className="relative z-10 flex flex-1 items-center py-12 sm:py-16">
          <div className="w-full site-px">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_SMOOTH }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2.5 border-l-2 border-red-500 pl-3">
                <span className="text-xs font-bold tracking-[0.2em] text-neutral-300 uppercase">
                  Plant-Direct B2B Desk
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Get In Touch
              </h1>

              <p className="mt-3.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Share your packaging requirements for quick sampling and
                plant-direct pricing.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f8] py-10 sm:py-14 lg:py-20">
        <div className="w-full site-px">
          <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="flex flex-col gap-6 lg:col-span-5"
            >
              <div className="flex-1 rounded-xl border border-neutral-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(0,0,0,0.04)] sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Plant &amp; Sales Office
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-2xl">
                  Contact Information
                </h2>

                <div className="mt-5 divide-y divide-neutral-100 border-t border-neutral-100 sm:mt-6">
                  <div className="flex items-start justify-between gap-3 py-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                          Factory &amp; Office
                        </p>
                        <p className="mt-1 text-sm leading-relaxed break-words text-neutral-600">
                          {address}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(address, "address")}
                      aria-label="Copy factory address"
                      className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-neutral-500 transition hover:border-brand-red hover:text-brand-red"
                    >
                      {copiedField === "address" ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-start gap-3 py-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                        Office Phone
                      </p>
                      <a
                        href={officePhoneHref}
                        className="mt-1 inline-block text-sm font-semibold tabular-nums text-neutral-700 transition hover:text-brand-red"
                      >
                        {officePhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3 py-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                          Email
                        </p>
                        <div className="mt-1 flex flex-col gap-1">
                          {emails.map((email) => (
                            <a
                              key={email}
                              href={`mailto:${email}`}
                              className="text-sm font-medium break-all text-neutral-700 transition hover:text-brand-red"
                            >
                              {email}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(emails[0], "email")}
                      aria-label="Copy primary email"
                      className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-neutral-500 transition hover:border-brand-red hover:text-brand-red"
                    >
                      {copiedField === "email" ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-start gap-3 pt-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                        Office Hours
                      </p>
                      <p className="mt-1 text-sm text-neutral-600">{hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-neutral-800 bg-[#14171a] p-5 text-white shadow-[0_14px_36px_rgba(0,0,0,0.14)] sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-brand-red"
                />
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-red-400 uppercase">
                      Leadership Desk
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                      Direct Management Contacts
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-red-400">
                    <UserCheck className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
                  {MANAGEMENT_CONTACTS.map((person) => (
                    <div key={person.name} className="py-4 first:pt-4 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-base font-bold text-white">
                          {person.name}
                        </p>
                        <span className="text-xs font-medium text-neutral-400">
                          {person.role}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {person.phones.map((phone) => (
                          <a
                            key={phone.label}
                            href={phone.href}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold tabular-nums text-neutral-100 transition hover:border-brand-red hover:bg-brand-red hover:text-white"
                          >
                            <Phone className="h-3.5 w-3.5 text-red-400" />
                            <span>{phone.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_SMOOTH }}
              className="flex lg:col-span-7"
            >
              <QuoteForm />
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="plant-location"
        className="scroll-mt-28 border-t border-neutral-200 bg-white py-10 sm:py-14 lg:py-20"
      >
        <div className="w-full site-px">
          <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#f8f8f9] p-5 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Plant Location
                </p>
                <h2 className="mt-2 text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                  Pune Corrugation Unit
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Direct highway dispatch from Wadki – Uruli Devachi Road across
                  Pune, PCMC, Chakan, Ranjangaon, and Maharashtra.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark sm:w-auto"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={officePhoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:border-brand-red hover:text-brand-red sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span>Call Before Visit</span>
                </a>
              </div>
            </div>

            <div className="min-h-[300px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 sm:min-h-[340px] lg:col-span-7 lg:min-h-[380px]">
              <iframe
                title="SA Coro Pack Pune Plant Location"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[300px] w-full border-0 sm:min-h-[340px] lg:min-h-[380px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}