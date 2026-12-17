"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/data/siteConfig";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const [scrollState, setScrollState] = useState({
    isScrollable: false,
    isAtTop: true,
    isAtBottom: false,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollState({
        isScrollable: maxScroll > 120,
        isAtTop: scrollY <= 40,
        isAtBottom: maxScroll > 0 && scrollY >= maxScroll - 40,
      });
    };

    updateScrollState();

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateScrollState);
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [pathname]);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  const message = encodeURIComponent(
    "Hello SA Coro Pack, I would like to inquire about corrugated boxes / packaging products."
  );

  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-2.5 sm:right-5 sm:bottom-5 sm:gap-3">
      {scrollState.isScrollable && (
        <div
          role="group"
          aria-label="Page scroll navigation"
          className="flex flex-col overflow-hidden rounded-full border border-white/25 bg-[#181c20]/92 text-white shadow-[0_10px_28px_rgba(0,0,0,0.32)] backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={handleScrollTop}
            disabled={scrollState.isAtTop}
            aria-label="Scroll to top"
            title="Scroll to top"
            className={`flex h-9 w-10 items-center justify-center transition sm:h-10 sm:w-11 ${
              scrollState.isAtTop
                ? "cursor-default text-white/30"
                : "cursor-pointer text-white/90 hover:bg-brand-red hover:text-white active:scale-95"
            }`}
          >
            <ChevronUp className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
          </button>

          <span aria-hidden="true" className="h-px w-full bg-white/20" />

          <button
            type="button"
            onClick={handleScrollBottom}
            disabled={scrollState.isAtBottom}
            aria-label="Scroll to bottom"
            title="Scroll to bottom"
            className={`flex h-9 w-10 items-center justify-center transition sm:h-10 sm:w-11 ${
              scrollState.isAtBottom
                ? "cursor-default text-white/30"
                : "cursor-pointer text-white/90 hover:bg-brand-red hover:text-white active:scale-95"
            }`}
          >
            <ChevronDown className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
          </button>
        </div>
      )}

      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d] active:scale-95 sm:h-13 sm:w-13"
      >
        <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}