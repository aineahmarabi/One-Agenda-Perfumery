"use client";

import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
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

/** Lets "idole" find "Idôle" and "linterdit" find "L’Interdit". */
const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").toLowerCase();

export function ShopBrowser() {
  const { products } = useCart();
  const params = useSearchParams();
  const pathname = usePathname();
  // The box keeps its own text so no letter is lost while the address catches up.
  const urlQ = params.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  // Take a new search from the top bar or the back button, but never overwrite what is being typed.
  useEffect(() => {
    if (document.activeElement?.id !== "shop-search") setQ(urlQ);
  }, [urlQ]);
  const audience = params.get("audience");
  const category = categories.find((c) => c === params.get("category"));
  const collection = collections.find((c) => c === params.get("collection"));

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    // Filtering from "Shop all" keeps the filters open; a category link does not.
    if (key !== "q") next.set("browse", "1");
    // Updates the address in place, with no trip to the server.
    window.history.replaceState(null, "", `${pathname}?${next}`);
  };

  const words = plain(q).split(/\s+/).filter(Boolean);
  const results = products.filter(
    (p) =>
      (!audience || p.audience === audience || p.audience === "Unisex") &&
      (!category || p.category === category) &&
      (!collection || p.collections.includes(collection)) &&
      words.every((w) => plain(`${p.brand} ${p.name} ${p.family ?? ""} ${Object.values(p.notes ?? {}).join(" ")}`).includes(w)),
  );
  const showFilters = params.has("browse") || !(audience || category || collection);
  const image = (category && categoryImages[category]) || collectionImage;
  // A type with no products yet keeps its placeholders instead of saying nothing matches.
  const none = !products.some((p) => !category || p.category === category);
  const shown = category ? [category] : categories;
  const title = [audience === "Unisex" && "Unisex", collection, category ?? (collection ? "" : "Everything"), audience && audience !== "Unisex" && `for ${audience}`].filter(Boolean).join(" ");

  return (
    <section className="pb-16">
      {/* Phones: the photo sits behind the text. Wide screens: it shows whole on the right and fades into the page. */}
      <div className="relative isolate -mt-14 overflow-hidden pt-14">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 lg:left-auto lg:aspect-[3/4] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]">
            <Image src={image} alt="" fill preload quality={90} sizes="(min-width: 1024px) 32rem, 100vw" className="object-cover object-top" />
          </div>
          <span className="absolute inset-0 bg-background/65 lg:hidden" />
          <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </motion.div>
        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:min-h-[36rem] lg:px-8">
          <Reveal className="lg:w-1/2">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground">Shop online: Your Favourite Fragrances. Just a Few Clicks Away.</p>
            <h1 className="mt-4 text-5xl font-light tracking-tighter sm:text-7xl">{title}</h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-foreground">Discover, browse and shop our fragrance collections from wherever you are. Our online store is designed to make your shopping experience simple, convenient and enjoyable. Whether you already know the fragrance you want or are exploring something new, our online store makes the journey effortless.</p>
            <label className="mt-8 flex items-center gap-4 border-b border-foreground py-3">
        <Search className="h-5 w-5" />
        <input id="shop-search" type="search" value={q} onChange={(e) => {
          setQ(e.target.value);
          update("q", e.target.value);
        }} placeholder="Search by fragrance, brand or product" aria-label="Search by fragrance, brand or product" className="w-full bg-transparent text-lg outline-none" />
      </label>
          </Reveal>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {showFilters && (
          <div className="mt-6 space-y-3">
            {filters.map(({ key, label, options }) => (
              <div key={key} className="flex items-center gap-4">
                <span className="w-20 shrink-0 text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
                <div className="flex gap-2 overflow-x-auto p-1">
                  {["", ...options].map((o) => {
                    const active = (params.get(key) ?? "") === o;
                    return (
                      <motion.button key={o} whileTap={{ scale: 0.95 }} onClick={() => update(key, o)} aria-pressed={active}
                        className={cn("whitespace-nowrap rounded-xl border px-4 py-1.5 text-sm transition-colors", active ? "border-primary bg-primary text-primary-foreground" : "hover:border-foreground")}>
                        {o || "All"}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          )}
        </Reveal>
        {none ? (
          <p className="mt-12 text-sm text-muted-foreground" role="status">The collection is arriving.</p>
        ) : (
          <p className="mt-12 text-sm text-muted-foreground" aria-live="polite">{results.length ? `${results.length} found` : "Nothing matches. Try another filter."}</p>
        )}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {none
            ? shown.flatMap((c) => Array.from({ length: category ? 8 : 2 }, (_, i) => <ProductCard key={`${c}-${i}`} category={c} />))
            : results.map((p) => <ProductCard key={p.slug} category={p.category} product={p} />)}
        </div>
      </div>
    </section>
  );
}
