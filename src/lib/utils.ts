import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { NO_PRICE } from "./products";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

/** Change the currency here if the shop sells in something other than Kenyan shillings. */
export const CURRENCY = { code: "KES", locale: "en-KE" };

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat(CURRENCY.locale, {
    style: "currency",
    currency: CURRENCY.code,
    maximumFractionDigits: 0,
  }).format(amount);

export const priceText = (price: number) => (price ? formatPrice(price) : NO_PRICE);

/** A total is only shown once every line in it has a price. */
export const totalText = (prices: number[]) => priceText(prices.includes(0) ? 0 : prices.reduce((a, b) => a + b, 0));
