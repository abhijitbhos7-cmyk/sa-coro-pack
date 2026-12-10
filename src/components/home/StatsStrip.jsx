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
    <div className="px-6 py-7 text-center sm:py-8">
      <p className="text-3xl font-extrabold tabular-nums text-brand-red sm:text-4xl">
        {count}
        {suffix}
      </p>
      <p className="mt-1.5 text-sm font-medium text-neutral-700">{label}</p>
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
      className="border-b border-neutral-200/80 bg-white pt-8 pb-6 sm:pt-10 sm:pb-8"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="rounded-xl border border-neutral-200/90 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-2 divide-y divide-neutral-200 md:grid-cols-4 md:divide-x md:divide-y-0">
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