export const audiences = ["Men", "Women", "Unisex"] as const;
export const categories = ["Perfumes", "Colognes", "Facials", "Body Wash"] as const;
export const collections = [
  "Bestsellers",
  "Classic & Legendary",
  "Contemporary",
  "Arabian & Oud",
  "Everyday",
  "Luxury & Premium",
  "New Arrivals",
  "Special Offers",
  "Gift Collections",
] as const;

export type Audience = (typeof audiences)[number];
export type Category = (typeof categories)[number];
export type Collection = (typeof collections)[number];

export interface Size {
  label: string;
  price: number;
  inStock: boolean;
}

export interface Product {
  slug: string;
  brand: string;
  name: string;
  audience: Audience;
  category: Category;
  collections: Collection[];
  description: string;
  /** URL of the uploaded photo. Empty shows the silhouette. */
  image: string;
  sizes: Size[];
  concentration?: "Eau de Parfum" | "Eau de Toilette" | "Parfum" | "Eau de Cologne";
  family?: string;
  notes?: { top: string; heart: string; base: string };
  occasions?: string[];
}

export const NO_PRICE = "Price to be announced";
/** Products without a price can still be ordered; the shop confirms the price with the customer. */
export const sizesOf = (product: Product): Size[] =>
  product.sizes.length ? product.sizes : [{ label: "", price: 0, inStock: true }];
export const concentrations = ["Eau de Parfum", "Eau de Toilette", "Parfum", "Eau de Cologne"] as const;
export const toSlug = (category: Category) => category.toLowerCase().replace(" ", "-");
export const previewCategory = (slug: string) => categories.find((c) => slug === `preview-${toSlug(c)}`);
export const shopHref = (key: "audience" | "category" | "collection", value: string) => `/shop?${key}=${encodeURIComponent(value)}`;
