"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { itemKey, useCart } from "@/lib/cart";
import { NO_PRICE, sizesOf, type Product } from "@/lib/products";
import { cn, formatPrice } from "@/lib/utils";
import { BuyButtons } from "./BuyButtons";

export function AddToBag({ product }: { product: Product }) {
  const { items, openCart } = useCart();
  const sizes = sizesOf(product);
  const [size, setSize] = useState(sizes.find((s) => s.inStock) ?? sizes[0]);
  const inCart = items[itemKey(product.slug, size.label)] ?? 0;
  const price = size.price ? formatPrice(size.price) : NO_PRICE;
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="mt-5">
      <p className="text-2xl max-md:hidden">{price}</p>
      {!!product.sizes.length && (
        <>
          <p className="mt-1 text-sm text-muted-foreground">{size.inStock ? "In stock" : "Out of stock"}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button key={s.label} onClick={() => setSize(s)} aria-pressed={s === size} className={cn("rounded-xl border px-4 py-2 text-sm", s === size && "border-primary bg-primary text-primary-foreground")}>{s.label}</button>
            ))}
          </div>
        </>
      )}
      <div className="mt-3 max-w-md max-md:hidden">
        <BuyButtons product={product} size={size} />
      </div>
      {inCart > 0 && <button onClick={openCart} className="mt-4 text-sm underline" aria-live="polite">{inCart} in your cart. View cart</button>}
      {/* On phones the buttons stay pinned within thumb's reach. Attached to the page body so no animation can move them. */}
      {mounted && createPortal(
        <div data-buybar className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
          <p className="mb-2 flex justify-between gap-4 text-sm">
            <span className="truncate">{product.name}{size.label && ` · ${size.label}`}</span>
            <span className="shrink-0 font-medium">{price}</span>
          </p>
          <BuyButtons product={product} size={size} />
        </div>,
        document.body,
      )}
    </div>
  );
}
