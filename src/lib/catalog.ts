import details from "./details.json";
import productImages from "./productImages.json";
import type { Audience, Product } from "./products";

type Brand = [brand: string, ...items: [name: string, audience: Audience][]];

/** The client's product list. Prices and sizes are added in the admin once supplied. */
const list: Brand[] = [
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

/** Sent by the client after the first list. */
const more: Brand[] = [
  ["Mugler", ["Alien", "Women"]],
  ["Gucci", ["Flora Gorgeous Gardenia Gift Set", "Women"]],
  ["Lattafa", ["Khamrah", "Unisex"], ["Angham", "Unisex"]],
  ["Rasasi", ["Hawas For Him", "Men"]],
  ["Afnan", ["9PM", "Men"]],
];

/** Looked up on the web per product; the source links are in details.json. */
type Details = Partial<Pick<Product, "description" | "family" | "notes" | "occasions" | "concentration">>;
const found = details as Record<string, Details>;
/** Photos live in Convex file storage; scripts/upload-images.mjs writes this list. */
const photos = productImages as Record<string, string>;

/** The client's "Top 50 best-selling unisex perfumes". Ones already listed above are only marked, not added twice. */
const top: Brand[] = [
  ["Maison Francis Kurkdjian", ["Baccarat Rouge 540", "Unisex"], ["Baccarat Rouge 540 Extrait", "Unisex"], ["Gentle Fluidity Gold", "Unisex"], ["Gentle Fluidity Silver", "Unisex"]],
  ["Initio", ["Oud for Greatness", "Unisex"], ["Side Effect", "Unisex"], ["Musk Therapy", "Unisex"]],
  ["Xerjoff", ["Erba Pura", "Unisex"], ["Naxos", "Unisex"], ["Alexandria II", "Unisex"], ["Torino21", "Unisex"]],
  ["Louis Vuitton", ["Ombre Nomade", "Unisex"], ["Pacific Chill", "Unisex"], ["Imagination", "Unisex"], ["Symphony", "Unisex"], ["Afternoon Swim", "Unisex"]],
  ["Tom Ford", ["Tobacco Vanille", "Unisex"], ["Lost Cherry", "Unisex"], ["Oud Wood", "Unisex"], ["Black Orchid", "Unisex"]],
  ["Kilian", ["Angels’ Share", "Unisex"], ["Love, Don’t Be Shy", "Unisex"], ["Intoxicated", "Unisex"]],
  ["Ex Nihilo", ["Blue Talisman", "Unisex"], ["Fleur Narcotique", "Unisex"]],
  ["Le Labo", ["Santal 33", "Unisex"], ["Another 13", "Unisex"]],
  ["Byredo", ["Gypsy Water", "Unisex"], ["Bal d’Afrique", "Unisex"], ["Mojave Ghost", "Unisex"]],
  ["Maison Crivelli", ["Hibiscus Mahajad", "Unisex"]],
  ["Amouage", ["Guidance", "Unisex"]],
  ["Nishane", ["Hacivat", "Unisex"], ["Ani", "Unisex"], ["Wulong Cha", "Unisex"]],
  ["Giardini di Toscana", ["Bianco Latte", "Unisex"]],
  ["Mancera", ["Instant Crush", "Unisex"], ["Cedrat Boise", "Unisex"]],
  ["Montale", ["Arabians Tonka", "Unisex"], ["Intense Cafe", "Unisex"]],
  ["Lattafa", ["Khamrah", "Unisex"], ["Khamrah Qahwa", "Unisex"], ["Nebras", "Unisex"], ["Liam Grey", "Unisex"], ["Bade’e Al Oud Oud for Glory", "Unisex"], ["Ansaam Gold", "Unisex"]],
  ["Ahmed Al Maghribi", ["Marj", "Unisex"], ["Kaaf", "Unisex"]],
  ["Paris Corner", ["Tiramisu Speculoos", "Unisex"], ["Khair Fusion", "Unisex"]],
];

const slugs = (brands: Brand[]) => brands.flatMap(([brand, ...items]) => items.map(([name]) => slugify(`${brand} ${name}`)));
const bestsellers = new Set(slugs(top));

const pick = ({ description = "", family, notes, occasions, concentration }: Details = {}) => ({
  description,
  ...(family && { family }),
  ...(notes && { notes }),
  ...(occasions && { occasions }),
  ...(concentration && { concentration }),
});

const products = (brands: Brand[]): Product[] => brands.flatMap(([brand, ...items]) =>
  items.map(([name, audience]): Product => ({
    slug: slugify(`${brand} ${name}`),
    brand,
    name,
    audience,
    category: "Perfumes",
    collections: bestsellers.has(slugify(`${brand} ${name}`)) ? ["Bestsellers"] : [],
    image: photos[slugify(`${brand} ${name}`)] ?? "",
    sizes: [],
    concentration: name.endsWith("EDP") ? "Eau de Parfum" : name.endsWith("Parfum") ? "Parfum" : undefined,
    ...pick(found[slugify(`${brand} ${name}`)]),
  })),
);

export const additions = products(more);
const listed = [...additions, ...products(list)];
const known = new Set(listed.map((p) => p.slug));
export const topAdditions = products(top).filter((p) => !known.has(p.slug));
export const catalog: Product[] = [...topAdditions, ...listed];
