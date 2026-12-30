import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { categories, shopHref } from "@/lib/products";
import { listProducts } from "@/lib/server/db";

const experiences = [
  { title: "The Legends", text: "Timeless classics", collection: "Classic & Legendary" },
  { title: "The Contemporaries", text: "Modern fragrance culture", collection: "Contemporary" },
  { title: "The Arabian Collection", text: "The art of Oud and oriental perfumery", collection: "Arabian & Oud" },
];

export function Shelf() {
  const products = listProducts();
  return (
    <>
      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex items-end justify-between gap-4">
            <h2 className="text-4xl font-light sm:text-5xl">The shelf</h2>
            <Link href="/shop" className="text-sm uppercase tracking-widest underline underline-offset-8">View all</Link>
          </Reveal>
          {products.length === 0 && <p className="mt-4 text-muted-foreground">The collection is arriving.</p>}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {categories.map((c) => <ProductCard key={c} category={c} product={products.find((p) => p.category === c)} />)}
          </div>
        </div>
      </section>
      <section className="border-t px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal><h2 className="max-w-3xl text-3xl font-light sm:text-4xl">The Classics Never Fade. The Future Never Stops Creating.</h2></Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {experiences.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.1}>
                <Link href={shopHref("collection", e.collection)} className="group block h-full border-t border-foreground pt-6">
                  <h3 className="text-3xl font-light group-hover:italic">{e.title}</h3>
                  <p className="mt-2 text-muted-foreground">{e.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
