"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { Check, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";

const ease = [0.16, 1, 0.3, 1] as const;

/** The cart icon. When something is added, its photo flies in, the icon bumps and a short note confirms it. */
export function CartButton() {
  const { count, added, dismissAdded, openCart } = useCart();
  const still = useReducedMotion();
  const icon = useRef<HTMLButtonElement>(null);
  const bump = useAnimationControls();
  const [flight, setFlight] = useState<{ id: number; src: string; from: DOMRect; x: number; y: number } | null>(null);
  const [landed, setLanded] = useState(0);
  const [hovering, setHovering] = useState(false);
  // The server has no page body to attach to, so wait until the browser has taken over.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!added) return;
    const target = icon.current?.getBoundingClientRect();
    if (still || !added.from || !target || !added.product.image) {
      setLanded(added.id);
      return;
    }
    const { from } = added;
    setFlight({
      id: added.id,
      src: added.product.image,
      from,
      x: target.x + target.width / 2 - (from.x + from.width / 2),
      y: target.y + target.height / 2 - (from.y + from.height / 2),
    });
  }, [added, still]);

  useEffect(() => {
    if (landed) bump.start({ scale: [1, 1.5, 0.85, 1.15, 1], rotate: [0, -14, 10, -5, 0] }, { duration: 0.6 });
  }, [landed, bump]);

  // The note closes by itself, unless the pointer is resting on it.
  useEffect(() => {
    if (!added || hovering) return;
    const timer = setTimeout(dismissAdded, 4500);
    return () => clearTimeout(timer);
  }, [added, hovering, dismissAdded]);

  return (
    <>
      <motion.button ref={icon} type="button" onClick={() => { dismissAdded(); openCart(); }} animate={bump} aria-label={`Cart, ${count} items`} className="relative">
        <ShoppingBag className="h-5 w-5" />
        {count > 0 && (
          <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-xs text-background">{count}</motion.span>
        )}
        {landed > 0 && (
          <motion.span key={`ring-${landed}`} aria-hidden="true" initial={{ scale: 0.6, opacity: 0.8 }} animate={{ scale: 2.6, opacity: 0 }} transition={{ duration: 0.8, ease }}
            className="pointer-events-none absolute -inset-1 rounded-full border-2 border-primary" />
        )}
      </motion.button>

      {/* Outside the navbar, whose blur would otherwise trap these inside it. */}
      {mounted && createPortal(
        <>
          {flight && (
            <motion.div key={flight.id} aria-hidden="true" className="pointer-events-none fixed z-[80]"
              style={{ left: flight.from.x, top: flight.from.y, width: flight.from.width, height: flight.from.height }}
              initial={{ x: 0, y: 0, scale: 0.8, opacity: 1 }}
              animate={{ x: flight.x, y: flight.y, scale: 0.08, opacity: [1, 1, 0.6], rotate: 12 }}
              // Different curves across and up give the path its arc.
              transition={{ duration: 0.85, x: { duration: 0.85, ease: [0.5, 0, 0.75, 0.4] }, y: { duration: 0.85, ease: [0.2, 0.8, 0.3, 1] }, scale: { duration: 0.85, ease: [0.4, 0, 0.6, 1] } }}
              onAnimationComplete={() => { setLanded(flight.id); setFlight(null); }}>
              <Image src={flight.src} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" quality={90} unoptimized={!flight.src.startsWith("https://")} className="object-contain drop-shadow-xl" />
            </motion.div>
          )}
          <div role="status" className="pointer-events-none fixed inset-x-4 top-20 z-[55] flex justify-end sm:left-auto sm:right-6">
            <AnimatePresence>
              {added && landed === added.id && (
                <motion.div initial={{ opacity: 0, y: -12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4, ease }}
                  onPointerEnter={() => setHovering(true)} onPointerLeave={() => setHovering(false)}
                  className="pointer-events-auto relative w-full overflow-hidden rounded-2xl border bg-background p-4 shadow-xl sm:w-80">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background"><Check className="h-3 w-3" /></span>
                    Added to your cart
                    <button type="button" onClick={() => { setHovering(false); dismissAdded(); }} aria-label="Close" className="ml-auto"><X className="h-4 w-4" /></button>
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    {added.product.image && <Image src={added.product.image} alt="" width={56} height={64} unoptimized={!added.product.image.startsWith("https://")} className="h-16 w-14 shrink-0 object-contain" />}
                    <div className="min-w-0">
                      <p className="truncate">{added.product.name}{added.size.label && ` · ${added.size.label}`}</p>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">by {added.product.brand}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2 text-sm">
                    <button type="button" onClick={() => { setHovering(false); dismissAdded(); openCart(); }} className="flex-1 rounded-xl border border-primary py-2 text-primary hover:bg-muted">View cart ({count})</button>
                    <Link href="/checkout" onClick={() => { setHovering(false); dismissAdded(); }} className="flex-1 rounded-xl bg-primary py-2 text-center text-background hover:opacity-90">Checkout</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>,
        document.body,
      )}
    </>
  );
}
