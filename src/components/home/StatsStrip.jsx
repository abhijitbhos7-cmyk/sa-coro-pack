"use client";

import { useEffect, useRef, useState } from "react";
import { statsData } from "@/data/homeData";

function AnimatedStat({ value, label, startAnimation }) {
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    const step = 5;
    const duration = 1800;
    const startTime = performance.now();
    let frameId;

    const updateCount = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 2);
      const rawValue = easedProgress * target;

      const steppedValue =
        progress < 1
          ? Math.min(target, Math.floor(rawValue / step) * step)
          : target;

      setCount(steppedValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(updateCount);
      }
    };

    frameId = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(frameId);
  }, [startAnimation, target]);

  return (
    <div className="bg-white px-4 py-6 text-center sm:px-6 sm:py-8">
      <p className="text-2xl font-extrabold tabular-nums text-brand-red sm:text-3xl lg:text-4xl">
        {count}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs font-medium text-neutral-700 sm:text-sm">
        {label}
      </p>
    </div>
  );
}

export default function StatsStrip() {
  const sectionRef = useRef(null);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const mountTime = performance.now();
    let delayTimer;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const elapsed = performance.now() - mountTime;
          const delay = elapsed < 1350 ? 1350 - elapsed : 0;

          delayTimer = setTimeout(() => {
            setStartAnimation(true);
          }, delay);

          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      clearTimeout(delayTimer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-neutral-200/80 bg-white pt-6 pb-6 sm:pt-10 sm:pb-8"
    >
      <div className="w-full site-px">
        <div className="overflow-hidden rounded-xl border border-neutral-200/90 bg-neutral-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-2 gap-px md:grid-cols-4">
            {statsData.map((stat) => (
              <AnimatedStat
                key={stat.label}
                value={stat.value}
                label={stat.label}
                startAnimation={startAnimation}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}