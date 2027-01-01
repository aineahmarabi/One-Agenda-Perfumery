"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** A perfume bottle that fills as you read down the page. Tap it to go back up. */
export function ScrollToTop() {
  const [show, setShow] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  // Surface of the liquid: bottom of the bottle (empty) up to its shoulder (full).
  const level = useTransform(scrollYProgress, [0, 1], [58, 22]);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 500));

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          // Sits high enough to clear the footer credit at the very bottom of the page.
          className="fixed bottom-28 right-4 z-40 text-foreground drop-shadow-lg sm:right-6 max-md:[body:has([data-buybar])_&]:bottom-32"
        >
          <svg viewBox="0 0 44 60" className="h-16 w-12" aria-hidden="true">
            <defs>
              <clipPath id="bottle-body"><rect x="4" y="20" width="36" height="37" rx="11" /></clipPath>
            </defs>
            <rect x="4" y="20" width="36" height="37" rx="11" className="fill-background" />
            <g clipPath="url(#bottle-body)">
              <motion.g style={{ y: level }}>
                <motion.path
                  d="M-44 0q11-5 22 0t22 0t22 0t22 0t22 0V44H-44Z"
                  fill="currentColor"
                  animate={reduce ? undefined : { x: [0, 44] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
                />
              </motion.g>
            </g>
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="20" width="36" height="37" rx="11" />
              <path d="M18 20v-6M26 20v-6" />
            </g>
            <rect x="13" y="3" width="18" height="11" rx="3" fill="currentColor" />
            {/* Arrow drawn twice so it stays readable above and below the liquid line. */}
            <path d="M22 46V32M16 38l6-6 6 6" fill="none" className="stroke-background" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 46V32M16 38l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
