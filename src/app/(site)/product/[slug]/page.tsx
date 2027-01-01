import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/ui/AddToBag";
import { Bestseller } from "@/components/ui/Bestseller";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { Silhouette, Skeleton } from "@/components/ui/Skeleton";
import { previewCategory, shopHref } from "@/lib/products";
import { getProduct, listProducts } from "@/lib/server/db";
import { similarTo } from "@/lib/similar";

type Props = { params: Promise<{ slug: string }> };

const fields = ["Fragrance concentration", "Fragrance family", "Principal notes", "When to wear", "Available bottle sizes", "Price and availability"];

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  const category = product?.category ?? previewCategory(slug);
  if (!category) notFound();

  const details = product && [
    ["Fragrance concentration", product.concentration],
    ["Fragrance family", product.family],
    ["Top notes", product.notes?.top],
    ["Heart notes", product.notes?.heart],
    ["Base notes", product.notes?.base],
  ].filter(([, value]) => value);
  const similar = product ? similarTo(product, listProducts()) : [];

  return (
    <section className="px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href={shopHref("category", category)} className="text-sm text-muted-foreground hover:text-foreground">← {category}</Link>
        <div data-product className="mt-4 grid items-start gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <Reveal>
            {product?.image ? (
              <Image src={product.image} alt={`${product.brand} ${product.name}`} width={800} height={1000} preload fetchPriority="high" quality={90} sizes="(min-width: 768px) 40vw, 100vw" unoptimized={!product.image.startsWith("https://")} className="max-h-[38svh] w-full object-contain md:max-h-[calc(100svh-12rem)]" />
            ) : (
              <Silhouette category={category} className="mx-auto max-w-md" />
            )}
          </Reveal>
          <Reveal delay={0.1}>
            {product ? (
              <>
                <Bestseller product={product} className="mb-3" />
                <h1 className="text-4xl font-light">{product.name}</h1>
                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">by {product.brand}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{product.description}</p>
                <AddToBag product={product} />
              </>
            ) : (
              <>
                <h1 className="text-xs uppercase tracking-[0.3em]">{category}: coming soon</h1>
                <Skeleton className="mt-6 h-12 w-3/4" />
                <Skeleton className="mt-6 h-4 w-full" />
                <Skeleton className="mt-3 h-4 w-5/6" />
              </>
            )}
            {!!product?.occasions?.length && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <h2 className="mr-2 text-xs uppercase tracking-[0.2em]">When to wear</h2>
                {product.occasions.map((o) => <span key={o} className="rounded-xl border px-3 py-1 text-sm">{o}</span>)}
              </div>
            )}
            <dl className="mt-5 grid grid-cols-2 gap-x-6 border-t lg:grid-cols-3">
              {(details || fields.map((f) => [f, undefined])).map(([label, value]) => (
                <div key={label} className="border-b py-3">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-sm">{value ?? <Skeleton className="h-3 w-24" />}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        {!!similar.length && (
          <Reveal>
            <h2 className="mt-24 text-3xl font-light">You may also like</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {similar.map((p) => <ProductCard key={p.slug} product={p} category={p.category} />)}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
