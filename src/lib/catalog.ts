import type { Audience, Product } from "./products";

/** The client's product list. Prices, sizes, notes and photos are added in the admin once supplied. */
const list: [brand: string, ...items: [name: string, audience: Audience][]][] = [
  ["Dior", ["Sauvage EDP", "Men"], ["Sauvage Elixir", "Men"]],
  ["Chanel", ["Bleu de Chanel EDP", "Men"], ["Allure Homme Sport", "Men"]],
  ["YSL", ["Y EDP", "Men"], ["Libre EDP", "Women"]],
  ["Armani", ["Stronger With You Intensely", "Men"], ["Acqua di Giò Profondo", "Men"]],
  ["Rabanne", ["1 Million Parfum", "Men"], ["Invictus Victory", "Men"]],
  ["Jean Paul Gaultier", ["Le Male Elixir", "Men"], ["Ultra Male", "Men"]],
  ["Versace", ["Eros EDP", "Men"], ["Dylan Blue", "Men"]],
  ["Carolina Herrera", ["Bad Boy Cobalt", "Men"], ["Good Girl", "Women"]],
  ["Tom Ford", ["Oud Wood", "Unisex"], ["Ombré Leather", "Unisex"]],
  ["Creed", ["Aventus", "Men"], ["Silver Mountain Water", "Unisex"]],
  ["Parfums de Marly", ["Layton", "Unisex"], ["Delina", "Women"]],
  ["Xerjoff", ["Naxos", "Unisex"], ["Erba Pura", "Unisex"]],
  ["Initio", ["Oud for Greatness", "Unisex"], ["Side Effect", "Unisex"]],
  ["Givenchy", ["Gentleman Réserve Privée", "Men"], ["L’Interdit", "Women"]],
  ["Prada", ["Luna Rossa Carbon", "Men"], ["Paradoxe", "Women"]],
  ["Valentino", ["Born in Roma Uomo", "Men"], ["Born in Roma Donna", "Women"]],
  ["Burberry", ["Goddess", "Women"], ["Her EDP", "Women"]],
  ["Lancôme", ["La Vie Est Belle", "Women"], ["Idôle", "Women"]],
  ["Dolce & Gabbana", ["The One EDP", "Men"], ["Light Blue", "Women"]],
  ["Gucci", ["Guilty Pour Homme", "Men"], ["Flora Gorgeous Gardenia", "Women"]],
  ["Montblanc", ["Explorer", "Men"], ["Legend", "Men"]],
  ["Azzaro", ["The Most Wanted", "Men"], ["Wanted by Night", "Men"]],
  ["Viktor & Rolf", ["Spicebomb Extreme", "Men"], ["Flowerbomb", "Women"]],
  ["Narciso Rodriguez", ["For Her EDP", "Women"], ["Musc Noir Rose", "Women"]],
  ["Maison Francis Kurkdjian", ["Baccarat Rouge 540", "Unisex"]],
];

const slugify = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const catalog: Product[] = list.flatMap(([brand, ...items]) =>
  items.map(([name, audience]) => ({
    slug: slugify(`${brand} ${name}`),
    brand,
    name,
    audience,
    category: "Perfumes",
    collections: [],
    description: "",
    image: `/images/products/${slugify(`${brand} ${name}`)}.webp`,
    sizes: [],
    concentration: name.endsWith("EDP") ? "Eau de Parfum" : name.endsWith("Parfum") ? "Parfum" : undefined,
  })),
);
