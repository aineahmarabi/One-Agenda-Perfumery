"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Product } from "./products";

type Items = Record<string, number>;

/** A bag entry is keyed by product and bottle size. */
export const itemKey = (slug: string, size: string) => `${slug}|${size}`;

function toLine(products: Product[], [key, quantity]: [string, number]) {
  const [slug, label] = key.split("|");
  const product = products.find((p) => p.slug === slug);
  const size = product?.sizes.find((s) => s.label === label);
  return product && size ? [{ key, quantity, product, size }] : [];
}

function useCartState(products: Product[]) {
  const [items, setItems] = useState<Items>({});
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem("oagm-bag") ?? "{}") ?? {});
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("oagm-bag", JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const setQuantity = (key: string, quantity: number) =>
    setItems((current) => {
      const next = { ...current };
      if (quantity > 0) next[key] = Math.min(quantity, 20);
      else delete next[key];
      return next;
    });

  const lines = Object.entries(items).flatMap((entry) => toLine(products, entry));
  const clear = useCallback(() => setItems({}), []);
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const total = lines.reduce((n, l) => n + l.size.price * l.quantity, 0);

  return { products, items, lines, count, total, ready, setQuantity, clear, open, openCart, closeCart };
}

const CartContext = createContext<ReturnType<typeof useCartState> | null>(null);

export function CartProvider({ products, children }: { products: Product[]; children: React.ReactNode }) {
  return <CartContext.Provider value={useCartState(products)}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
