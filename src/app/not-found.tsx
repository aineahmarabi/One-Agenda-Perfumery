"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;
const mist = [[-34, -46], [-14, -62], [8, -70], [28, -58], [44, -38], [-44, -24], [18, -44]];

/** The zero of "404" is a perfume bottle that sprays and drifts. */
export default function NotFound() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-[100svh] flex-col items-center justify-center gap-12 overflow-hidden px-4">
        <h1 className="sr-only">Error 404: page not found</h1>
        <div className="flex items-end text-[8rem] font-extralight leading-none tracking-tighter sm:text-[14rem]" aria-hidden="true">
          <motion.span initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>4</motion.span>
          <motion.svg viewBox="0 0 100 150" className="h-[1.1em] w-[0.75em] overflow-visible" fill="none" stroke="currentColor" strokeWidth="2"
            animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            {mist.map(([x, y], i) => (
              <motion.circle key={i} cx="50" cy="30" r="2.5" fill="currentColor" stroke="none"
                animate={{ x: [0, x], y: [0, y], opacity: [0, 1, 0], scale: [0.4, 1.4] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.18, ease: "easeOut" }} />
            ))}
            <motion.rect x="39" y="32" width="22" height="18" rx="3" animate={{ y: [0, 0, 4, 0, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
            <path d="M44 50v10M56 50v10" />
            <rect x="12" y="60" width="76" height="86" rx="36" />
            <motion.path d="M20 108q15-10 30 0t30 0" animate={{ y: [0, 6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
          </motion.svg>
          <motion.span initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>4</motion.span>
        </div>
        <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease }}>
          <Link href="/shop" className="inline-block rounded-xl bg-foreground px-8 py-3 uppercase tracking-widest text-background hover:opacity-90 active:scale-[0.98]">Explore the shop</Link>
        </motion.div>
      </main>
    </MotionConfig>
  );
}
