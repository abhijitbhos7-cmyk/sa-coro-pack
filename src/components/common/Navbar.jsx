"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      <div className="bg-[#181c20] text-[12px] tracking-wide text-neutral-300">
        <div className="site-px flex w-full items-center justify-between py-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href={siteConfig.officePhoneHref}
              className="font-medium transition hover:text-white"
            >
              {siteConfig.officePhone}
            </a>
            <span className="text-neutral-600">|</span>
            <a
              href={`mailto:${siteConfig.emails[0]}`}
              className="transition hover:text-white"
            >
              {siteConfig.emails[0]}
            </a>
          </div>
          <div className="hidden text-[12px] font-medium text-neutral-300 sm:block">
            {siteConfig.locationShort}
          </div>
        </div>
      </div>

      <div className="border-b border-neutral-200/90 bg-white/95 backdrop-blur-xs">
        <div className="site-px flex h-[70px] w-full items-center justify-between sm:h-[74px]">
          <div className="flex items-center md:flex-1">
            <Link href="/" className="flex shrink-0 items-center">
              <img
                src="/images/logo.png"
                alt="SA Coro Pack - An ISO 9001-2015 Certified Company"
                className="h-11 w-auto object-contain sm:h-12 lg:h-[52px]"
              />
            </Link>
          </div>

          <nav className="hidden items-center justify-center gap-6 md:flex lg:gap-9">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-[15px] tracking-[0.01em] transition-colors lg:text-[16px] ${
                    isActive
                      ? "font-semibold text-brand-red"
                      : "font-medium text-neutral-700 hover:text-brand-red"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-brand-red" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end md:flex-1">
            <Link
              href="/contact"
              className="hidden shrink-0 items-center justify-center rounded-md bg-brand-red px-5 py-2.5 text-[14px] font-semibold tracking-[0.01em] text-white shadow-xs transition hover:bg-brand-red-dark md:inline-flex"
            >
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-neutral-700 transition hover:bg-neutral-100 md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="site-px border-b border-neutral-200 bg-white py-4 md:hidden">
          <nav className="flex flex-col space-y-2">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2 text-[15px] font-medium ${
                    isActive
                      ? "bg-red-50 font-semibold text-brand-red"
                      : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-brand-red px-4 py-2.5 text-center text-[15px] font-semibold text-white hover:bg-brand-red-dark"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}