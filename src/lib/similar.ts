import type { Product } from "./products";

const words = (text = "") => new Set(text.toLowerCase().split(/[^a-zà-ÿ]+/).filter((w) => w.length > 2));
const notes = (p: Product) =>
  new Set(Object.values(p.notes ?? {}).join(",").toLowerCase().split(",").map((n) => n.trim()).filter(Boolean));
const shared = (a: Set<string>, b: Set<string>) => [...a].filter((x) => b.has(x)).length;

/** The closest matches by scent family and notes, keeping men's and women's fragrances apart. */
export function similarTo(product: Product, all: Product[], count = 4): Product[] {
  const family = words(product.family);
  const own = notes(product);
  return all
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .filter((p) => product.audience === "Unisex" || p.audience === "Unisex" || p.audience === product.audience)
    .map((p) => ({ p, score: shared(family, words(p.family)) * 3 + shared(own, notes(p)) + (p.brand === product.brand ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ p }) => p);
}
