"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  Award,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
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

  const mapQuery = encodeURIComponent(
    `SA Coro Pack, ${address}`
  );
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

  const quickChannels = [
    {
      icon: Phone,
      label: "Plant Office Desk",
      value: officePhone,
      href: officePhoneHref,
    },
    {
      icon: Mail,
      label: "Sales & RFQ Email",
      value: emails[0],
      href: `mailto:${emails[0]}`,
    },
    {
      icon: Clock,
      label: "Production Hours",
      value: "Mon–Sat · 8 AM – 8 PM",
      href: "#plant-location",
    },
    {
      icon: MapPin,
      label: "Manufacturing Unit",
      value: "Uruli Devachi, Pune",
      href: "#plant-location",
    },
  ];

  return (
    <div className="bg-white">
      <section
        ref={heroRef}
        className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-[#14171a] text-white sm:min-h-[440px]"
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
                    Contact · Plant-Direct B2B Desk
                  </span>
                </div>

                <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                  Get In Touch
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                  We&apos;d love to hear from you. Send us your requirements and
                  our team will respond as soon as possible.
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
                      Fast Sampling &amp; Bulk Quotes
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      ISO 9001:2015 Pune Plant · Direct Dispatch
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 bg-[#14171a]/95">
          <div className="w-full px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {quickChannels.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-3.5 px-4 py-4.5 transition-colors hover:bg-white/[0.04] sm:px-6 sm:py-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-red-400 transition-colors group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-bold text-white group-hover:text-red-300">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f8] py-14 lg:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="flex flex-col gap-6 lg:col-span-5"
            >
              <div className="flex-1 rounded-xl border border-neutral-200/90 bg-white p-7 shadow-[0_8px_28px_rgba(0,0,0,0.04)] sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Plant &amp; Sales Office
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal">
                  Contact Information
                </h2>
                <p className="mt-2 text-sm text-neutral-600">
                  Reach our Pune dispatch office directly for order status,
                  sampling appointments, or bulk industrial supply.
                </p>

                <div className="mt-7 divide-y divide-neutral-100 border-t border-neutral-100">
                  <div className="flex items-start justify-between gap-4 py-4.5">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                          Factory &amp; Office
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-600">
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

                  <div className="flex items-start gap-3.5 py-4.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                        Office Phone
                      </p>
                      <a
                        href={officePhoneHref}
                        className="mt-1 inline-block text-sm font-semibold text-neutral-700 transition hover:text-brand-red"
                      >
                        {officePhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-4.5">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                          Email
                        </p>
                        <div className="mt-1 flex flex-col gap-1">
                          {emails.map((email) => (
                            <a
                              key={email}
                              href={`mailto:${email}`}
                              className="text-sm font-medium text-neutral-700 transition hover:text-brand-red"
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

                  <div className="flex items-start gap-3.5 pt-4.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-red">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-brand-charcoal uppercase">
                        Office Hours
                      </p>
                      <p className="mt-1 text-sm text-neutral-600">{hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-neutral-800 bg-[#14171a] p-7 text-white shadow-[0_14px_36px_rgba(0,0,0,0.14)] sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-brand-red"
                />
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-red-400 uppercase">
                      Leadership Desk
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold text-white">
                      Direct Management Contacts
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-red-400">
                    <UserCheck className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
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
        className="scroll-mt-28 border-t border-neutral-200 bg-white py-14 lg:py-20"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#f8f8f9] p-7 sm:p-9 lg:col-span-5">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                  Visit Our Manufacturing Unit
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                  Pune Corrugation Plant &amp; Dispatch Yard
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Located along Wadki – Uruli Devachi Road with direct highway
                  connectivity for bulk B2B deliveries across Pune, PCMC,
                  Chakan, Ranjangaon, Mumbai, and Maharashtra.
                </p>

                <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6 text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <span>{address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-brand-red" />
                    <span>ISO 9001:2015 Certified · In-House ECT &amp; Burst QA</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={officePhoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span>Call Before Visit</span>
                </a>
              </div>
            </div>

            <div className="min-h-[340px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 lg:col-span-7 lg:min-h-[400px]">
              <iframe
                title="SA Coro Pack Pune Plant Location"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 lg:min-h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}