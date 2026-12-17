"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 1600);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            opacity: 0,
            transition: {
              y: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
              opacity: { duration: 0.65, ease: "easeOut" },
            },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#d9b8b8] via-[#f2e8e8] to-[#e9e4e4]"
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07]">
            <Image
              src="/images/splash-logo.png"
              alt=""
              width={520}
              height={520}
              className="h-auto w-[75vw] max-w-[520px] object-contain"
              priority
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            <div className="mb-4 flex h-28 w-28 items-center justify-center bg-white p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:mb-5 sm:h-36 sm:w-36 sm:p-4 md:h-40 md:w-40">
              <Image
                src="/images/splash-logo.png"
                alt="SA Coro Pack Logo"
                width={130}
                height={130}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            <p className="text-xs font-bold tracking-[0.14em] uppercase sm:text-sm md:text-base">
              <span className="text-brand-red">POWERING</span>{" "}
              <span className="text-brand-charcoal">RELIABLE PACKAGING</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}