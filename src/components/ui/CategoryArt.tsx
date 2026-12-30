"use client";

import { motion } from "framer-motion";
import type { Category } from "@/lib/products";

const ease = [0.16, 1, 0.3, 1] as const;

const vessel = { rest: { y: 0, rotate: 0 }, hover: { y: -8, rotate: -4 } };
const cap = { rest: { y: 0 }, hover: { y: -10 } };

const glass = "fill-current [fill-opacity:0.14]";
const solid = "fill-current";

/** Illustrations of each kind of vessel, not of any particular product. */
const art: Record<Category, { body: React.ReactNode; top: React.ReactNode; air: [number, number, number][] }> = {
  Perfumes: {
    body: (
      <>
        <circle cx="60" cy="102" r="40" className={glass} />
        <path d="M24 108a36 36 0 0 0 72 0z" className="fill-current [fill-opacity:0.22]" />
        <circle cx="60" cy="102" r="30" />
        <path d="M51 63V52h18v11" />
      </>
    ),
    top: <path d="M46 30h28l-5 22H51z" className={solid} />,
    air: [[92, 36, 2.5], [103, 26, 4], [105, 46, 2], [114, 36, 3]],
  },
  Colognes: {
    body: (
      <>
        <rect x="34" y="56" width="52" height="88" rx="6" className={glass} />
        <path d="M34 100h52v38a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" className="fill-current [fill-opacity:0.22]" />
        <rect x="45" y="78" width="30" height="40" />
        <path d="M50 56V46h20v10" />
      </>
    ),
    top: <rect x="44" y="24" width="32" height="22" rx="3" className={solid} />,
    air: [[93, 30, 2.5], [104, 22, 3.5], [105, 40, 2], [113, 31, 2.5]],
  },
  Facials: {
    body: (
      <>
        <rect x="18" y="92" width="84" height="52" rx="16" className={glass} />
        <path d="M18 122h84v6a16 16 0 0 1-16 16H34a16 16 0 0 1-16-16z" className="fill-current [fill-opacity:0.22]" />
        <rect x="38" y="106" width="44" height="22" rx="11" />
      </>
    ),
    top: <rect x="24" y="70" width="72" height="22" rx="7" className={solid} />,
    air: [[24, 48, 3], [60, 34, 5], [92, 50, 2.5], [76, 22, 2]],
  },
  "Body Wash": {
    body: (
      <>
        <path d="M34 80c0-14 12-22 26-22s26 8 26 22v52a12 12 0 0 1-12 12H46a12 12 0 0 1-12-12z" className={glass} />
        <path d="M34 108c18-10 34 10 52 0v24a12 12 0 0 1-12 12H46a12 12 0 0 1-12-12z" className="fill-current [fill-opacity:0.22]" />
        <path d="M52 58V46h16v12" />
      </>
    ),
    top: <path d="M55 46V30h10v16zM42 20h23v10H42z" className={solid} />,
    air: [[24, 40, 6], [94, 46, 8], [103, 24, 4], [22, 64, 3]],
  },
};

export function CategoryArt({ category, className }: { category: Category; className?: string }) {
  const { body, top, air } = art[category];
  return (
    <svg viewBox="0 0 120 160" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.g variants={vessel} transition={{ duration: 0.6, ease }}>
        {body}
        <motion.g variants={cap} transition={{ duration: 0.6, ease }}>{top}</motion.g>
      </motion.g>
      {air.map(([x, y, r], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          variants={{ rest: { opacity: 0.35, y: 0 }, hover: { opacity: 1, y: -10 } }}
          transition={{ duration: 0.6, delay: i * 0.06, ease }}
        />
      ))}
    </svg>
  );
}
