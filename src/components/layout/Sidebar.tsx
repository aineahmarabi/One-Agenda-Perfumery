"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { infoLinks, legalLinks, shopLinks } from "@/lib/nav";
import { useDrawer } from "./useDrawer";

const ease = [0.16, 1, 0.3, 1] as const;

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeButton = useDrawer(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="shade" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm" />
          <motion.aside key="panel" role="dialog" aria-modal="true" aria-label="Menu" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ duration: 0.5, ease }}
            className="fixed inset-y-0 left-0 z-[70] flex w-[85vw] max-w-sm flex-col overflow-y-auto rounded-r-2xl bg-background">
            <div className="flex items-center justify-between border-b p-6">
              <span className="text-sm uppercase tracking-[0.3em]">One Agenda</span>
              <button ref={closeButton} onClick={onClose} aria-label="Close menu"><X className="h-5 w-5" /></button>
            </div>
            <ul className="p-3">
              {[["Shop all", "/shop"] as const, ...shopLinks].map(([label, href], i) => (
                <motion.li key={label} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease }}>
                  <Link href={href} onClick={onClose} className="group flex items-center justify-between rounded-xl px-3 py-3 text-3xl font-light tracking-tighter transition-colors hover:bg-foreground hover:text-background">
                    {label}
                    <ArrowUpRight className="h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <ul className="mt-auto grid grid-cols-2 gap-x-4 gap-y-3 border-t p-6 text-sm">
              {[...infoLinks, ...legalLinks.slice(0, 3)].map(([label, href]) => (
                <li key={label}><Link href={href} onClick={onClose} className="hover:underline">{label}</Link></li>
              ))}
            </ul>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
