"use server";

import { addMessage, addOrder, getProduct, HAS_STORAGE } from "./server/db";
import { allow } from "./server/limit";
import { sizesOf } from "./products";
import { TERMS_VERSION } from "./site";

export type FormState = {
  error?: string;
  done?: string;
  order?: { lines: { name: string; size: string; quantity: number; price: number }[]; total: number; details: string[] };
};

const text = (data: FormData, key: string, max = 200) => String(data.get(key) ?? "").trim().slice(0, max);
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isPhone = (value: string) => /^\+?[\d\s()-]{7,20}$/.test(value);

export async function sendMessage(_: FormState, data: FormData): Promise<FormState> {
  // Hidden field that people never see; bots tend to fill it in.
  if (text(data, "website")) return { done: "Thank you. Your message has been received." };
  const m = { name: text(data, "name"), email: text(data, "email"), phone: text(data, "phone", 30), topic: text(data, "topic"), message: text(data, "message", 3000) };
  if (!m.name || !m.message) return { error: "Please add your name and a message." };
  if (!isEmail(m.email)) return { error: "Please enter a valid email address." };
  if (m.phone && !isPhone(m.phone)) return { error: "Please enter a valid phone number, or leave it empty." };
  if (!HAS_STORAGE) return { error: "Online messages are not open yet. Please check back soon." };
  if (!allow("message", 20)) return { error: "Too many messages just now. Please try again in a few minutes." };
  addMessage(m);
  return { done: "Thank you. Your message has been received." };
}

export async function placeOrder(cart: Record<string, number>, _: FormState, data: FormData): Promise<FormState> {
  const details = {
    name: text(data, "name"), phone: text(data, "phone", 30), email: text(data, "email"),
    location: text(data, "location", 300), instructions: text(data, "instructions", 1000), payment: text(data, "payment"),
  };
  if (!details.name || !details.location) return { error: "Please add your full name and delivery location." };
  if (!isPhone(details.phone)) return { error: "Please enter a valid telephone number." };
  if (!isEmail(details.email)) return { error: "Please enter a valid email address." };
  if (!details.payment) return { error: "Please choose a payment method." };
  if (data.get("accept") !== "yes") return { error: "Please accept the Terms of Service and Privacy Policy to place your order." };

  // Prices and stock always come from the database, never from the browser.
  const lines = [];
  for (const [key, quantity] of Object.entries(cart).slice(0, 50)) {
    const [slug, label] = key.split("|");
    const product = getProduct(slug);
    const size = product && sizesOf(product).find((s) => s.label === label);
    if (!product || !size?.inStock || !Number.isInteger(quantity) || quantity < 1 || quantity > 20)
      return { error: "Something in your cart is no longer available. Please review your cart." };
    lines.push({ name: `${product.brand} ${product.name}`, size: label, quantity, price: size.price });
  }
  if (!lines.length) return { error: "Your cart is empty." };
  if (!HAS_STORAGE) return { error: "Online orders are not open yet. Please check back soon." };
  if (!allow("order", 30)) return { error: "Too many orders just now. Please try again in a few minutes." };

  const total = lines.reduce((n, l) => n + l.price * l.quantity, 0);
  const id = addOrder({ ...details, lines, total, termsAccepted: `version ${TERMS_VERSION} at ${new Date().toISOString()}` });
  return {
    done: `Order #${id} received. Our team will contact you to confirm prices, delivery charges and payment.`,
    order: { lines, total, details: [details.name, details.phone, details.email, details.location, details.instructions, details.payment].filter(Boolean) },
  };
}
