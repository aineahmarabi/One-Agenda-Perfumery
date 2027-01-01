"use client";

import Link from "next/link";
import { primary } from "@/components/forms/styles";
import { CartLines } from "@/components/ui/CartLines";
import { Reveal } from "@/components/ui/Reveal";
import { useCart } from "@/lib/cart";
import { totalText } from "@/lib/utils";

export default function CartPage() {
  const { lines, ready } = useCart();

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-3xl">
        <h1 className="text-5xl font-light">Your cart</h1>
        {!ready ? null : lines.length === 0 ? (
          <>
            <p className="mt-8 text-muted-foreground">Your cart is empty.</p>
            <Link href="/shop" className={`${primary} mt-8 inline-block`}>Browse the shop</Link>
          </>
        ) : (
          <>
            <div className="mt-8"><CartLines /></div>
            <div className="mt-6 flex justify-between border-t pt-6 text-xl"><span>Total</span><span>{totalText(lines.map((l) => l.size.price * l.quantity))}</span></div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/checkout" className={primary}>Proceed to checkout</Link>
              <Link href="/shop" className="rounded-xl border border-primary px-8 py-3 text-primary hover:bg-muted">Continue shopping</Link>
            </div>
          </>
        )}
      </Reveal>
    </section>
  );
}
