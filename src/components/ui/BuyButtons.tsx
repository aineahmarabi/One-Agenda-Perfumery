"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import { itemKey, useCart } from "@/lib/cart";
import { sizesOf, type Product, type Size } from "@/lib/products";
import { cn } from "@/lib/utils";

const button = "inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl border border-primary text-sm transition-colors disabled:opacity-40";

/** "Add to cart" and "Buy now" for one size. Cards pass `compact`. */
export function BuyButtons({ product, size, compact }: { product: Product; size?: Size; compact?: boolean }) {
  const { items, ready, setQuantity, add } = useCart();
  const router = useRouter();
  const [justAdded, setJustAdded] = useState(0);
  const sizes = sizesOf(product);
  const chosen = size ?? sizes.find((s) => s.inStock) ?? sizes[0];
  const key = itemKey(product.slug, chosen.label);
  const inCart = items[key] ?? 0;
  const disabled = !ready || !chosen.inStock;
  const box = cn(button, compact ? "px-3 py-2" : "px-8 py-3");

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(0), 1600);
    return () => clearTimeout(timer);
  }, [justAdded]);

  // With several sizes, a card can't know which one is wanted.
  if (compact && sizes.length > 1)
    return <Link href={`/product/${product.slug}`} className={cn(box, "mt-3 w-full")}>Choose a size</Link>;

  const state = !chosen.inStock ? "out" : justAdded ? "added" : "add";

  return (
    <div className={cn("flex gap-2", compact ? "mt-3 flex-col xl:flex-row" : "flex-wrap")}>
      <motion.button type="button" whileTap={{ scale: 0.92 }} disabled={disabled}
        onClick={(e) => {
          // The pinned phone bar sits outside the product, so fall back to the page's own photo.
          add(product, chosen, (e.currentTarget.closest("[data-product]") ?? document.querySelector("[data-product]"))?.querySelector("img")?.getBoundingClientRect());
          setJustAdded(Date.now());
        }}
        aria-label={`Add ${product.name} to cart`} className={cn(box, "flex-1", justAdded ? "bg-muted font-medium text-primary" : "text-primary hover:bg-muted")}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={state} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.18 }} className="flex items-center gap-2">
            {state === "added" ? <><Check className="h-4 w-4" />Added</> : <><ShoppingBag className="h-4 w-4" />{state === "out" ? "Out of stock" : "Add to cart"}</>}
            {state === "add" && inCart > 0 && <span className="rounded-full bg-primary px-1.5 text-xs text-background">{inCart}</span>}
          </motion.span>
        </AnimatePresence>
      </motion.button>
      <motion.button type="button" whileTap={{ scale: 0.92 }} disabled={disabled} onClick={() => { if (!inCart) setQuantity(key, 1); router.push("/checkout"); }}
        aria-label={`Buy ${product.name} now`} className={cn(box, "flex-1 bg-primary text-primary-foreground hover:opacity-90")}>
        Buy now
      </motion.button>
    </div>
  );
}
