"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";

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

const GRID_COLS = 6;
const GRID_ROWS = 5;
const TILES = Array.from({ length: GRID_ROWS * GRID_COLS }, (_, idx) => ({
  row: Math.floor(idx / GRID_COLS),
  col: idx % GRID_COLS,
}));

const HERO_EASE = [0.22, 1, 0.36, 1];

// Tracks whether the initial Preloader splash has already run in this session
let hasInitialSplashPlayed = false;

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [tilesRevealed, setTilesRevealed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Wait 1.25s on initial load/reload for Preloader logo swipe-up; start immediately on SPA clicks
  const [introDelay] = useState(() => (hasInitialSplashPlayed ? 0.06 : 1.25));

  useEffect(() => {
    hasInitialSplashPlayed = true;
  }, []);

  const { scrollY } = useScroll();
  const contentOpacity = useTransform(scrollY, [0, 420], [1, 0.15]);
  const contentY = useTransform(scrollY, [0, 420], [0, -36]);
  const videoScale = useTransform(scrollY, [0, 520], [1, 1.07]);
  const overlayOpacity = useTransform(scrollY, [0, 460], [0, 0.45]);

  const handleVideoEnd = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  const handleScrollDown = () => {
    const nextSection = document.getElementById("home-content");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeVideo = HERO_VIDEOS[currentIndex];
  const textBaseDelay = prefersReducedMotion ? 0 : introDelay + 0.72;

  return (
    <section className="sticky top-[104px] z-0 flex h-[calc(100svh-104px)] min-h-[520px] w-full items-center overflow-hidden bg-white sm:top-[108px] sm:h-[calc(100svh-108px)]">
      {/* Live Auto-Playing 3-Video Background Reel */}
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0 h-full w-full bg-brand-charcoal will-change-transform"
      >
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
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
      </motion.div>

      {/* 30-Tile Diagonal Rotate-Scale Grid Reveal (plays after Preloader swipe-up) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: tilesRevealed ? 0 : 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 z-[5] grid grid-cols-6 grid-rows-5 bg-white"
        >
          {TILES.map(({ row, col }) => {
            const isLastTile = row === GRID_ROWS - 1 && col === GRID_COLS - 1;
            const tileDelay = introDelay + (row + col) * 0.048;

            return (
              <motion.div
                key={`${row}-${col}`}
                initial={{ scale: 0, rotate: -14, opacity: 0 }}
                animate={{ scale: 1.015, rotate: 0, opacity: 1 }}
                transition={{
                  duration: 0.54,
                  delay: tileDelay,
                  ease: HERO_EASE,
                }}
                onAnimationComplete={() => {
                  if (isLastTile) {
                    setTilesRevealed(true);
                  }
                }}
                className="relative h-full w-full overflow-hidden will-change-transform"
              >
                <div
                  style={{
                    width: `${GRID_COLS * 100}%`,
                    height: `${GRID_ROWS * 100}%`,
                    transform: `translate(-${(col * 100) / GRID_COLS}%, -${
                      (row * 100) / GRID_ROWS
                    }%)`,
                  }}
                  className="relative"
                >
                  <img
                    src={activeVideo.poster}
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Scroll Curtain Darkening Overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="pointer-events-none absolute inset-0 z-[6] bg-black"
      />

      {/* Hero Typography & CTAs (Reveals right as the tile wave locks in) */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-2xl">
          <div className="overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: textBaseDelay,
                ease: HERO_EASE,
              }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 backdrop-blur-xs"
            >
              <span className="h-2 w-2 rounded-full bg-brand-red" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-neutral-100 uppercase">
                ISO 9001:2015 Certified Manufacturing
              </span>
            </motion.div>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: textBaseDelay + 0.12,
                ease: HERO_EASE,
              }}
              className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[56px]"
            >
              Premium Box and Tape Packaging for Every Industry
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: textBaseDelay + 0.24,
                ease: HERO_EASE,
              }}
              className="mt-5 max-w-lg text-[16px] font-normal leading-[1.65] text-neutral-200 sm:text-[18px]"
            >
              Custom corrugated solutions manufactured to the highest standards.
            </motion.p>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: textBaseDelay + 0.36,
              ease: HERO_EASE,
            }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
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
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Down Cue */}
      <motion.button
        type="button"
        onClick={handleScrollDown}
        style={{ opacity: contentOpacity }}
        aria-label="Scroll to content"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-white/75 transition hover:text-white"
      >
        <span className="text-[10px] font-semibold tracking-[0.26em] uppercase">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.button>

      {/* Video Reel Indicator Dots */}
      <div className="absolute right-4 bottom-7 z-20 flex items-center gap-2 sm:right-6 lg:right-10">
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