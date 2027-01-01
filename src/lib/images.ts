import type { Category } from "./products";
import photos from "./productImages.json";

/**
 * Site photography, kept in Convex file storage.
 * To change one, put a file of the same name in a folder and run scripts/upload-images.mjs on it.
 */
const all = photos as Record<string, string>;

export const categoryImages: Partial<Record<Category, string>> = {
  Perfumes: all.perfumes,
  Colognes: all.colognes,
  Facials: all.facials,
  "Body Wash": all["body-wash"],
};

/** The front page's three windows per side: African, fair European and dark-haired Caucasian. */
export const heroModels: Record<"Women" | "Men", string[]> = {
  Women: [all["hero-women-african"], all["hero-women-european"], all["hero-women-caucasian"]],
  Men: [all["hero-men-african"], all["hero-men-european"], all["hero-men-caucasian"]],
};

export const collectionImage = all.collection;
