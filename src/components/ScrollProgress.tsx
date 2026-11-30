"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[9999] h-0.5 origin-left bg-grad-brand"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
