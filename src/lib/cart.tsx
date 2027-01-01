"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { sizesOf, type Product, type Size } from "./products";

type Items = Record<string, number>;

/** The last thing put in the cart, used to show the shopper it arrived. `from` is where its photo was on screen. */
export type Added = { id: number; product: Product; size: Size; from?: DOMRect };

/** A bag entry is keyed by product and bottle size. */
export const itemKey = (slug: string, size: string) => `${slug}|${size}`;

function toLine(products: Product[], [key, quantity]: [string, number]) {
  const [slug, label] = key.split("|");
  const product = products.find((p) => p.slug === slug);
  const size = product && sizesOf(product).find((s) => s.label === label);
  return product && size ? [{ key, quantity, product, size }] : [];
}

function useCartState(products: Product[]) {
  const [items, setItems] = useState<Items>({});
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<Added | null>(null);
  const dismissAdded = useCallback(() => setAdded(null), []);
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

  const add = (product: Product, size: Size, from?: DOMRect) => {
    const key = itemKey(product.slug, size.label);
    setQuantity(key, (items[key] ?? 0) + 1);
    setAdded({ id: Date.now(), product, size, from });
  };

  const lines = Object.entries(items).flatMap((entry) => toLine(products, entry));
  const clear = useCallback(() => setItems({}), []);
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const total = lines.reduce((n, l) => n + l.size.price * l.quantity, 0);

  return { products, items, lines, count, total, ready, setQuantity, add, added, dismissAdded, clear, open, openCart, closeCart };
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
