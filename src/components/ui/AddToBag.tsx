"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { itemKey, useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";
import { cn, formatPrice } from "@/lib/utils";

export function AddToBag({ product }: { product: Product }) {
  const { items, ready, setQuantity, openCart } = useCart();
  const [size, setSize] = useState(product.sizes.find((s) => s.inStock) ?? product.sizes[0]);
  const key = itemKey(product.slug, size.label);
  const inBag = items[key] ?? 0;

  return (
    <div className="mt-8">
      <p className="text-2xl">{formatPrice(size.price)}</p>
      <p className="mt-1 text-sm text-muted-foreground">{size.inStock ? "In stock" : "Out of stock"}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {product.sizes.map((s) => (
          <button key={s.label} onClick={() => setSize(s)} aria-pressed={s === size} className={cn("rounded-xl border px-4 py-2 text-sm", s === size && "border-foreground bg-foreground text-background")}>{s.label}</button>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <motion.button whileTap={{ scale: 0.98 }} disabled={!ready || !size.inStock} onClick={() => {
          setQuantity(key, inBag + 1);
          openCart();
        }} className="rounded-xl bg-foreground px-8 py-3 text-background disabled:opacity-40">Add to cart</motion.button>
        {inBag > 0 && <button onClick={openCart} className="text-sm underline" aria-live="polite">{inBag} in your cart. View cart</button>}
      </div>
    </div>
  );
}
