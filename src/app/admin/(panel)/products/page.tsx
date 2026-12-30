import Link from "next/link";
import { Plus } from "lucide-react";
import { primary } from "@/components/forms/styles";
import { Reveal } from "@/components/ui/Reveal";
import { requireAdmin } from "@/lib/server/auth";
import { listProducts } from "@/lib/server/db";
import { formatPrice } from "@/lib/utils";

export default async function Products() {
  await requireAdmin();
  const products = listProducts();
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-light">Products</h1>
        <Link href="/admin/products/new" className={`${primary} inline-flex items-center gap-2`}><Plus className="h-4 w-4" />Add product</Link>
      </div>
      {products.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No products yet. Add the first one and it appears on the shop straight away.</p>
      ) : (
        <Reveal>
          <ul className="mt-8 divide-y rounded-2xl border">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/admin/products/${p.slug}`} className="flex flex-wrap items-center justify-between gap-4 p-4 hover:bg-muted">
                  <span><span className="block text-lg">{p.brand} {p.name}</span><span className="text-sm text-muted-foreground">{p.category} · {p.audience}</span></span>
                  <span className="text-right text-sm">
                    {p.sizes.length ? `From ${formatPrice(Math.min(...p.sizes.map((s) => s.price)))}` : "No price yet"}
                    <span className="block text-muted-foreground">{!p.sizes.length ? "Not for sale yet" : p.sizes.some((s) => s.inStock) ? "In stock" : "Out of stock"}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </>
  );
}
