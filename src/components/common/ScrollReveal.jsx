"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE_OUT = [0.16, 1, 0.3, 1];

export default function ScrollReveal({
  children,
  direction = "up",
  distance = 60,
  delay = 0,
  duration = 1.05,
  once = true,
  amount = 0.2,
  margin = "0px 0px -120px 0px",
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = {
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    none: { x: 0, y: 0 },
  }[direction] || { x: 0, y: distance };

  const effectiveDelay = delay * 1.6 + 0.08;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount, margin }}
      transition={{ duration, delay: effectiveDelay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}