"use client";

import Link from "next/link";
import { useEffect } from "react";
import { field, primary } from "@/components/forms/styles";
import { useSubmit } from "@/components/forms/useSubmit";
import { Reveal } from "@/components/ui/Reveal";
import { placeOrder } from "@/lib/actions";
import { useCart } from "@/lib/cart";
import { priceText, totalText } from "@/lib/utils";

const details = [
  { name: "name", label: "Full name", type: "text", auto: "name" },
  { name: "phone", label: "Contact telephone number", type: "tel", auto: "tel" },
  { name: "email", label: "Email address", type: "email", auto: "email" },
  { name: "location", label: "Delivery location", type: "text", auto: "street-address" },
];
const payments = ["Mobile money", "Debit and credit cards", "Approved digital payment options", "Other payment arrangements"];

export default function CheckoutPage() {
  const { lines, items, ready, clear } = useCart();
  const cart = Object.fromEntries(lines.map((l) => [l.key, items[l.key]]));
  const { state, pending, onSubmit } = useSubmit(placeOrder.bind(null, cart));
  useEffect(() => {
    if (state.done) clear();
  }, [state.done, clear]);

  if (state.done)
    return (
      <section className="px-4 py-24 text-center">
        <Reveal className="mx-auto max-w-xl">
          <h1 className="text-5xl font-light">Thank you</h1>
          <p role="status" className="mt-6 text-lg leading-relaxed">{state.done}</p>
          {state.order && (
            <div className="mt-8 rounded-2xl border p-6 text-left text-sm">
              <ul className="space-y-2">
                {state.order.lines.map((l) => (
                  <li key={`${l.name}-${l.size}`} className="flex justify-between gap-4"><span>{l.quantity} × {l.name}{l.size && ` (${l.size})`}</span><span>{priceText(l.price * l.quantity)}</span></li>
                ))}
              </ul>
              <p className="mt-4 flex justify-between border-t pt-4 text-base"><span>Total before delivery</span><span>{totalText(state.order.lines.map((l) => l.price * l.quantity))}</span></p>
              {state.order.details.map((d) => <p key={d} className="mt-1 text-muted-foreground">{d}</p>)}
              <p className="mt-4">Keep a copy of this order with our <Link href="/terms" target="_blank" className="underline">Terms of Service</Link>.</p>
              <button type="button" onClick={() => window.print()} className="mt-4 underline">Print or save this order</button>
            </div>
          )}
          <Link href="/shop" className={`${primary} mt-8 inline-block`}>Continue shopping</Link>
        </Reveal>
      </section>
    );

  if (!ready) return <section className="min-h-[60vh]" />;
  if (lines.length === 0)
    return (
      <section className="px-4 py-24 text-center">
        <Reveal>
          <h1 className="text-5xl font-light">Checkout</h1>
          <p className="mt-6 text-muted-foreground">Your cart is empty.</p>
          <Link href="/shop" className={`${primary} mt-8 inline-block`}>Browse the shop</Link>
        </Reveal>
      </section>
    );

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <form className="mx-auto max-w-3xl space-y-12" onSubmit={onSubmit}>
        <Reveal><h1 className="text-5xl font-light">Checkout</h1></Reveal>
        <Reveal>
          <fieldset className="space-y-4">
            <legend className="mb-4 text-2xl">1. Delivery details</legend>
            {details.map(({ name, label, type, auto }) => (
              <label key={name} className="block text-sm">{label}<input name={name} type={type} autoComplete={auto} required className={field} /></label>
            ))}
            <label className="block text-sm">Preferred delivery instructions (optional)<textarea name="instructions" rows={3} className={field} /></label>
          </fieldset>
        </Reveal>
        <Reveal>
          <fieldset className="space-y-2">
            <legend className="mb-4 text-2xl">2. Payment method</legend>
            {payments.map((p) => (
              <label key={p} className="flex cursor-pointer items-center gap-4 rounded-xl border p-4 has-[:checked]:border-foreground">
                <input type="radio" name="payment" value={p} required className="accent-foreground" />{p}
              </label>
            ))}
          </fieldset>
        </Reveal>
        <Reveal>
          <h2 className="text-2xl">3. Order summary</h2>
          <ul className="mt-4 space-y-2">
            {lines.map(({ key, quantity, product, size }) => (
              <li key={key} className="flex justify-between gap-4"><span>{quantity} × {product.name}{size.label && ` (${size.label})`}</span><span>{priceText(size.price * quantity)}</span></li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t pt-4 text-xl"><span>Total</span><span>{totalText(lines.map((l) => l.size.price * l.quantity))}</span></p>
          <p className="mt-2 text-sm text-muted-foreground">Nothing is charged now. We will contact you to confirm prices, delivery charges and payment.</p>
          {state.error && <p role="alert" className="mt-4 text-sm font-medium">{state.error}</p>}
          <label className="mt-6 flex items-start gap-3 text-sm">
            <input type="checkbox" name="accept" value="yes" required className="mt-1 h-4 w-4 accent-foreground" />
            <span>I am 18 or over, and I have read and accept the <Link href="/terms" target="_blank" className="underline">Terms of Service</Link> and <Link href="/privacy" target="_blank" className="underline">Privacy Policy</Link>.</span>
          </label>
          <Link href="/cart" className="mt-4 inline-block text-sm underline">Go back and change my order</Link>
          <button disabled={pending} className={`${primary} mt-4 w-full`}>{pending ? "Placing order…" : "Confirm order"}</button>
        </Reveal>
      </form>
    </section>
  );
}
