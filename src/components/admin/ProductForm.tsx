"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { field, primary } from "@/components/forms/styles";
import { useSubmit } from "@/components/forms/useSubmit";
import { deleteProduct, upsertProduct } from "@/lib/admin-actions";
import { audiences, categories, collections, concentrations, type Product } from "@/lib/products";

export function ProductForm({ product }: { product?: Product }) {
  const { state, pending, onSubmit } = useSubmit(upsertProduct);
  const nextId = useRef(product?.sizes.length || 1);
  const [sizes, setSizes] = useState(
    product?.sizes.length ? product.sizes.map((s, id) => ({ ...s, id })) : [{ id: 0, label: "", price: 0, inStock: true }],
  );

  return (
    <>
      <form onSubmit={onSubmit} className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        <input type="hidden" name="slug" value={product?.slug ?? ""} />
        <label className="text-sm">Brand<input name="brand" required defaultValue={product?.brand} className={field} /></label>
        <label className="text-sm">Product name<input name="name" required defaultValue={product?.name} className={field} /></label>
        <label className="text-sm">For<select name="audience" defaultValue={product?.audience} className={field}>{audiences.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label className="text-sm">Type<select name="category" defaultValue={product?.category} className={field}>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="text-sm sm:col-span-2">Description<textarea name="description" rows={4} defaultValue={product?.description} className={field} /></label>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm">Collections</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {collections.map((c) => (
              <label key={c} className="cursor-pointer rounded-xl border px-4 py-2 text-sm has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background">
                <input type="checkbox" name="collections" value={c} defaultChecked={product?.collections.includes(c)} className="sr-only" />{c}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2 sm:col-span-2">
          <legend className="mb-2 text-sm">Bottle sizes and prices (KES)</legend>
          {sizes.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center gap-2">
              <input name="sizeLabel" aria-label="Size" placeholder="100 ml" required defaultValue={s.label} className="w-28 rounded-xl border px-4 py-2" />
              <input name="sizePrice" aria-label="Price" type="number" min="1" step="1" placeholder="Price" required defaultValue={s.price || ""} className="w-36 rounded-xl border px-4 py-2" />
              <select name="sizeStock" aria-label="Stock" defaultValue={s.inStock ? "yes" : "no"} className="rounded-xl border px-4 py-2">
                <option value="yes">In stock</option><option value="no">Out of stock</option>
              </select>
              {sizes.length > 1 && <button type="button" aria-label="Remove size" onClick={() => setSizes(sizes.filter((x) => x.id !== s.id))}><Trash2 className="h-4 w-4" /></button>}
            </div>
          ))}
          <button type="button" onClick={() => setSizes([...sizes, { id: nextId.current++, label: "", price: 0, inStock: true }])} className="inline-flex items-center gap-2 text-sm underline"><Plus className="h-4 w-4" />Add another size</button>
        </fieldset>

        <label className="text-sm">Concentration<select name="concentration" defaultValue={product?.concentration ?? ""} className={field}><option value="">Not applicable</option>{concentrations.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="text-sm">Fragrance family<input name="family" defaultValue={product?.family} placeholder="e.g. Woody" className={field} /></label>
        <label className="text-sm">Top notes<input name="top" defaultValue={product?.notes?.top} className={field} /></label>
        <label className="text-sm">Heart notes<input name="heart" defaultValue={product?.notes?.heart} className={field} /></label>
        <label className="text-sm">Base notes<input name="base" defaultValue={product?.notes?.base} className={field} /></label>
        <label className="text-sm">Occasions (separate with commas)<input name="occasions" defaultValue={product?.occasions?.join(", ")} className={field} /></label>

        <label className="text-sm sm:col-span-2">Photo (JPEG, PNG or WebP, up to 5 MB)
          {product?.image && <Image src={product.image} alt="Current photo" width={96} height={120} unoptimized className="mt-2 h-28 w-24 rounded-xl object-cover" />}
          <input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={field} />
        </label>

        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          {state.error && <p role="alert" className="w-full text-sm font-medium">{state.error}</p>}
          <button disabled={pending} className={primary}>{pending ? "Saving…" : "Save product"}</button>
          <Link href="/admin/products" className="text-sm underline">Cancel</Link>
        </div>
      </form>
      {product && (
        <form action={deleteProduct} onSubmit={(e) => { if (!confirm(`Delete ${product.brand} ${product.name}? This cannot be undone.`)) e.preventDefault(); }} className="mt-12 border-t pt-6">
          <input type="hidden" name="slug" value={product.slug} />
          <button className="inline-flex items-center gap-2 text-sm underline"><Trash2 className="h-4 w-4" />Delete this product</button>
        </form>
      )}
    </>
  );
}
