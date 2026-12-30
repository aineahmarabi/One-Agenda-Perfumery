import { shopHref } from "./products";

export const shopLinks = [
  ["Women", shopHref("audience", "Women")],
  ["Men", shopHref("audience", "Men")],
  ["Unisex", shopHref("audience", "Unisex")],
  ["Arabian & Oud", shopHref("collection", "Arabian & Oud")],
  ["Gifts", shopHref("collection", "Gift Collections")],
] as const;

export const legalLinks = [
  ["Terms of Service", "/terms"],
  ["Privacy Policy", "/privacy"],
  ["Cookies", "/cookies"],
  ["Returns & Care", "/returns"],
] as const;

export const infoLinks = [
  ["Our Story", "/our-story"],
  ["Philosophy", "/philosophy"],
  ["Collections", "/collections"],
  ["Fragrance Notes", "/notes"],
  ["Our Commitment", "/commitment"],
  ["How to Order", "/how-to-order"],
  ["Delivery", "/delivery"],
  ["Returns & Care", "/returns"],
  ["Wholesale", "/wholesale"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
] as const;
