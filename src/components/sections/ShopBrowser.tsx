"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { categoryImages, collectionImage } from "@/lib/images";
import { audiences, categories, collections } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const filters = [
  { key: "audience", label: "For", options: audiences },
  { key: "category", label: "Type", options: categories },
  { key: "collection", label: "Collection", options: collections },
] as const;

export function ShopBrowser() {
  const { products } = useCart();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const q = params.get("q") ?? "";
  const audience = params.get("audience");
  const category = categories.find((c) => c === params.get("category"));
  const collection = collections.find((c) => c === params.get("collection"));

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    // Filtering from "Shop all" keeps the filters open; a category link does not.
    if (key !== "q") next.set("browse", "1");
    router.replace(`${pathname}?${next}`, { scroll: false });
  };

  const results = products.filter(
    (p) =>
      (!audience || p.audience === audience || p.audience === "Unisex") &&
      (!category || p.category === category) &&
      (!collection || p.collections.includes(collection)) &&
      `${p.brand} ${p.name} ${p.family ?? ""} ${Object.values(p.notes ?? {}).join(" ")}`.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const showFilters = params.has("browse") || !(audience || category || collection);
  const image = (category && categoryImages[category]) || collectionImage;
  const shown = category ? [category] : categories;
  const title = [audience === "Unisex" && "Unisex", collection, category ?? (collection ? "" : "Everything"), audience && audience !== "Unisex" && `for ${audience}`].filter(Boolean).join(" ");

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_20rem]">
          <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Shop online: Your Favourite Fragrances. Just a Few Clicks Away.</p>
          <h1 className="mt-4 text-5xl font-light tracking-tighter sm:text-7xl">{title}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Discover, browse and shop our fragrance collections from wherever you are. Our online store is designed to make your shopping experience simple, convenient and enjoyable. Whether you already know the fragrance you want or are exploring something new, our online store makes the journey effortless.</p>
          </div>
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-2xl lg:block">
            <Image src={image} alt="" fill priority sizes="20rem" className="object-cover" />
          </div>
          </div>
          <label className="mt-8 flex items-center gap-4 border-b border-foreground py-3">
            <Search className="h-5 w-5" />
            <input type="search" value={q} onChange={(e) => update("q", e.target.value)} placeholder="Search by fragrance, brand or product" aria-label="Search by fragrance, brand or product" className="w-full bg-transparent text-lg outline-none" />
          </label>
          {showFilters ? (
          <div className="mt-6 space-y-3">
            {filters.map(({ key, label, options }) => (
              <div key={key} className="flex items-center gap-4">
                <span className="w-20 shrink-0 text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
                <div className="flex gap-2 overflow-x-auto p-1">
                  {["", ...options].map((o) => {
                    const active = (params.get(key) ?? "") === o;
                    return (
                      <motion.button key={o} whileTap={{ scale: 0.95 }} onClick={() => update(key, o)} aria-pressed={active}
                        className={cn("whitespace-nowrap rounded-xl border px-4 py-1.5 text-sm transition-colors", active ? "border-foreground bg-foreground text-background" : "hover:border-foreground")}>
                        {o || "All"}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          ) : (
            <Link href="/shop" className="mt-6 inline-block text-sm uppercase tracking-widest underline underline-offset-8">Filter all products</Link>
          )}
        </Reveal>
        {products.length === 0 ? (
          <p className="mt-12 text-sm text-muted-foreground" role="status">The collection is arriving.</p>
        ) : (
          <p className="mt-12 text-sm text-muted-foreground" aria-live="polite">{results.length ? `${results.length} found` : "Nothing matches. Try another filter."}</p>
        )}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.length === 0
            ? shown.flatMap((c) => Array.from({ length: category ? 8 : 2 }, (_, i) => <ProductCard key={`${c}-${i}`} category={c} />))
            : results.map((p) => <ProductCard key={p.slug} category={p.category} product={p} />)}
        </div>
      </div>
    </section>
  );
}
