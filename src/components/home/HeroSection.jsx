"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const HERO_VIDEOS = [
  {
    src: "/videos/hero-1.mp4",
    poster: "/images/hero/factory-hero.jpg",
    label: "Automated Corrugated Box Conveyor Line",
  },
  {
    src: "/videos/hero-2.mp4",
    poster: "/images/hero/hero-tapes.jpg",
    label: "Industrial BOPP Tape Carton Sealing",
  },
  {
    src: "/videos/hero-4.mp4",
    poster: "/images/hero/factory-hero.jpg",
    label: "Corrugation Machinery & Fluted Sheets",
  },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleVideoEnd = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  const activeVideo = HERO_VIDEOS[currentIndex];

  return (
    <section className="relative flex min-h-[540px] w-full items-center overflow-hidden bg-brand-charcoal pb-28 pt-16 sm:min-h-[600px] sm:pb-32 lg:min-h-[640px]">
      <AnimatePresence initial={false}>
        <motion.video
          key={activeVideo.src}
          src={activeVideo.src}
          poster={activeVideo.poster}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={handleVideoEnd}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px] lg:text-[54px]">
            Premium Box and Tape Packaging for Every Industry
          </h1>

          <p className="mt-5 max-w-lg text-[16px] font-normal leading-[1.65] text-neutral-200 sm:text-[18px]">
            Custom corrugated solutions manufactured to the highest standards.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-3 text-[14px] font-semibold tracking-[0.01em] text-white shadow-md transition hover:bg-brand-red-dark"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/45 bg-white/10 px-6 py-3 text-[14px] font-semibold tracking-[0.01em] text-white backdrop-blur-xs transition hover:border-white hover:bg-white hover:text-brand-charcoal"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-24 right-4 z-20 flex items-center gap-2 sm:bottom-28 sm:right-6 lg:right-10">
        {HERO_VIDEOS.map((video, idx) => (
          <button
            key={video.src}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Play video ${idx + 1}: ${video.label}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? "w-7 bg-brand-red"
                : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}