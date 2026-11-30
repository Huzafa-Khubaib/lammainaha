"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Plain section wrapper — no shared Framer variants.
 * Parent stagger variants left nested children stuck at opacity:0
 * (empty gaps in Arabic / after language toggle).
 */
export function SectionReveal({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("section-pad", className)}>
      {children}
    </section>
  );
}

function isOnScreen(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh + 120 && rect.bottom > -120;
}

export function RevealItem({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.01 });
  const [shown, setShown] = useState(Boolean(reduce));

  // Immediate check — avoids opacity:0 when already in viewport (locale remounts)
  useLayoutEffect(() => {
    if (reduce) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (el && isOnScreen(el)) setShown(true);
  }, [reduce]);

  useLayoutEffect(() => {
    if (inView) setShown(true);
  }, [inView]);

  useLayoutEffect(() => {
    if (reduce || shown) return;
    const el = ref.current;
    if (!el) return;

    const check = () => {
      if (isOnScreen(el)) setShown(true);
    };

    const t1 = window.setTimeout(check, 100);
    const t2 = window.setTimeout(check, 500);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [reduce, shown]);

  return (
    <motion.div
      ref={ref}
      className={cn("min-w-0", className)}
      initial={false}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: shown ? 0.4 : 0,
        delay: shown && !reduce ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      // Never leave content unreadable if motion fails
      style={shown ? undefined : { pointerEvents: "none" }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedHeading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={cn("relative inline-block max-w-full text-balance", className)}>
      {children}
      <span
        aria-hidden
        className="mt-3 block h-1 w-16 rounded-full bg-grad-brand"
      />
    </Tag>
  );
}
