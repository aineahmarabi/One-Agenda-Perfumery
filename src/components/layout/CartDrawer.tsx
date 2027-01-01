"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { primary } from "@/components/forms/styles";
import { CartLines } from "@/components/ui/CartLines";
import { useCart } from "@/lib/cart";
import { totalText } from "@/lib/utils";
import { useDrawer } from "./useDrawer";

const ease = [0.16, 1, 0.3, 1] as const;

export function CartDrawer() {
  const { lines, count, open, closeCart } = useCart();
  const closeButton = useDrawer(open, closeCart);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="shade" onClick={closeCart} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm" />
          <motion.aside key="panel" role="dialog" aria-modal="true" aria-label="Your cart" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.5, ease }}
            className="fixed inset-y-0 right-0 z-[70] flex w-[90vw] max-w-md flex-col rounded-l-2xl bg-background">
            <div className="flex items-center justify-between border-b p-6">
              <span className="text-sm uppercase tracking-[0.3em]">Your cart{count > 0 && ` (${count})`}</span>
              <button ref={closeButton} onClick={closeCart} aria-label="Close cart"><X className="h-5 w-5" /></button>
            </div>
            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
                <p className="text-muted-foreground">Your cart is empty.</p>
                <Link href="/shop" onClick={closeCart} className={primary}>Browse the shop</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6"><CartLines onNavigate={closeCart} /></div>
                <div className="space-y-4 border-t p-6">
                  <p className="flex justify-between text-xl"><span>Total</span><span>{totalText(lines.map((l) => l.size.price * l.quantity))}</span></p>
                  <Link href="/checkout" onClick={closeCart} className={`${primary} block text-center`}>Proceed to checkout</Link>
                  <Link href="/cart" onClick={closeCart} className="block text-center text-sm underline">View full cart</Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
