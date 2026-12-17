import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t-2 border-brand-red bg-[#181c20] text-neutral-300">
      <div className="site-px w-full pt-12 pb-20 sm:pt-14 sm:pb-8">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="mb-4 inline-block rounded-md bg-white px-3 py-2"
            >
              <img
                src="/images/logo.png"
                alt="SA Coro Pack - An ISO 9001-2015 Certified Company"
                className="h-10 w-auto object-contain sm:h-11"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
              SA Coro Pack delivers premium corrugated boxes, industrial tapes,
              and custom packaging built for reliability, strength, and brand
              impact since 2005.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase sm:mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase sm:mb-4">
              Our Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/products?category=Corrugated%20Boxes"
                  className="transition hover:text-white"
                >
                  Corrugated Boxes
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Corrugated%20Boxes"
                  className="transition hover:text-white"
                >
                  Printed &amp; Heavy-Duty Cartons
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Tapes"
                  className="transition hover:text-white"
                >
                  BOPP, Paper &amp; Printed Tapes
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Rolls"
                  className="transition hover:text-white"
                >
                  EPE Foam, Bubble &amp; Stretch Rolls
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Custom Packaging Inquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="mb-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase sm:mb-4">
              Factory &amp; Office
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span className="min-w-0 break-words">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-red-400" />
                <a
                  href={siteConfig.officePhoneHref}
                  className="tabular-nums hover:text-white"
                >
                  {siteConfig.officePhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <div className="flex min-w-0 flex-col">
                  {siteConfig.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="break-words hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2.5 border-t border-neutral-800 pt-6 text-center text-xs text-neutral-400 sm:mt-12 sm:flex-row sm:gap-4 sm:pr-16 sm:text-left">
          <p>{siteConfig.copyright}</p>
          <p>Reliable. Renewable. Customizable.</p>
        </div>
      </div>
    </footer>
  );
}