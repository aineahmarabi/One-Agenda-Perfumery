"use server";

import { randomUUID } from "node:crypto";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { audiences, categories, collections, concentrations, type Product } from "./products";
import { endSession, requireAdmin, startSession } from "./server/auth";
import { getProduct, ORDER_STATUSES, removeProduct, saveProduct, setMessageHandled, setOrderStatus, UPLOAD_DIR } from "./server/db";
import { allow } from "./server/limit";
import type { FormState } from "./actions";

const text = (data: FormData, key: string, max = 200) => String(data.get(key) ?? "").trim().slice(0, max);
const pick = <T extends string>(options: readonly T[], value: string) => options.find((o) => o === value);

export async function login(_: FormState, data: FormData): Promise<FormState> {
  if (!allow("login", 10)) return { error: "Too many attempts. Please wait a few minutes." };
  if (!(await startSession(String(data.get("password") ?? "")))) return { error: "That password is not right." };
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/** Accepts only real JPEG, PNG or WebP files, judged by their first bytes. */
async function storeImage(file: File) {
  if (file.size > 5 * 1024 * 1024) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext =
    bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ? "jpg"
    : bytes.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])) ? "png"
    : bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP" ? "webp"
    : null;
  if (!ext) return null;
  const name = `${randomUUID()}.${ext}`;
  await writeFile(path.join(UPLOAD_DIR, name), bytes);
  return `/uploads/${name}`;
}

const slugify = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function upsertProduct(_: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const existing = getProduct(text(data, "slug"));
  const brand = text(data, "brand", 80);
  const name = text(data, "name", 120);
  const audience = pick(audiences, text(data, "audience"));
  const category = pick(categories, text(data, "category"));
  if (!brand || !name || !audience || !category) return { error: "Brand, name, audience and type are required." };

  const prices = data.getAll("sizePrice").map(Number);
  const stock = data.getAll("sizeStock");
  const sizes = data.getAll("sizeLabel").map((label, i) => ({ label: String(label).trim().slice(0, 30).replace(/\|/g, "/"), price: prices[i], inStock: stock[i] === "yes" }));
  if (!sizes.length || sizes.some((s) => !s.label || !Number.isFinite(s.price) || s.price <= 0))
    return { error: "Every size needs a label (e.g. 100 ml) and a price above zero." };
  if (new Set(sizes.map((s) => s.label)).size !== sizes.length) return { error: "Each size label must be different." };

  let image = existing?.image ?? "";
  const file = data.get("image");
  if (file instanceof File && file.size > 0) {
    const stored = await storeImage(file);
    if (!stored) return { error: "The photo must be a JPEG, PNG or WebP under 5 MB." };
    image = stored;
  }

  let slug = existing?.slug ?? (slugify(`${brand} ${name}`) || "product");
  if (!existing) for (let n = 2; getProduct(slug) || slug.startsWith("preview-"); n++) slug = `${slugify(`${brand} ${name}`) || "product"}-${n}`;

  const notes = { top: text(data, "top"), heart: text(data, "heart"), base: text(data, "base") };
  const product: Product = {
    slug, brand, name, audience, category, image, sizes,
    description: text(data, "description", 2000),
    collections: collections.filter((c) => data.getAll("collections").includes(c)),
    concentration: pick(concentrations, text(data, "concentration")),
    family: text(data, "family") || undefined,
    notes: notes.top || notes.heart || notes.base ? notes : undefined,
    occasions: text(data, "occasions").split(",").map((o) => o.trim()).filter(Boolean),
  };
  saveProduct(product);
  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function deleteProduct(data: FormData) {
  await requireAdmin();
  removeProduct(text(data, "slug"));
  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function updateOrder(data: FormData) {
  await requireAdmin();
  const status = pick(ORDER_STATUSES, text(data, "status"));
  if (status) setOrderStatus(Number(data.get("id")), status);
  revalidatePath("/admin", "layout");
}

export async function updateMessage(data: FormData) {
  await requireAdmin();
  setMessageHandled(Number(data.get("id")), data.get("handled") === "true");
  revalidatePath("/admin", "layout");
}
