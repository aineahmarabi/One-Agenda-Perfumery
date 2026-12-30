import type { Category } from "./products";

/** Add a file to public/images and name it here; every slot that wants it picks it up. */
export const categoryImages: Partial<Record<Category, string>> = {
  Perfumes: "/images/perfumes.jpg",
  Colognes: "/images/colognes.jpg",
  Facials: "/images/facials.jpg",
  "Body Wash": "/images/body-wash.jpg",
};

export const audienceImages: Partial<Record<"Women" | "Men", string>> = {
  Women: "/images/women.jpg",
  Men: "/images/men.jpg",
};

export const collectionImage = "/images/collection.jpg";
