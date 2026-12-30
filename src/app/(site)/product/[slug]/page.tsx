import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/ui/AddToBag";
import { Reveal } from "@/components/ui/Reveal";
import { Silhouette, Skeleton } from "@/components/ui/Skeleton";
import { NO_PRICE, previewCategory, shopHref } from "@/lib/products";
import { getProduct } from "@/lib/server/db";

type Props = { params: Promise<{ slug: string }> };

const fields = ["Fragrance concentration", "Fragrance family", "Principal notes", "Suitable occasions", "Available bottle sizes", "Price and availability"];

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
    ["Suitable occasions", product.occasions?.join(", ")],
  ].filter(([, value]) => value);

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href={shopHref("category", category)} className="text-sm text-muted-foreground hover:text-foreground">← {category}</Link>
        <div className="mt-8 grid items-start gap-12 md:grid-cols-2">
          <Reveal>
            {product?.image ? (
              <Image src={product.image} alt={`${product.brand} ${product.name}`} width={800} height={1000} priority unoptimized className="aspect-[4/5] w-full rounded-xl bg-muted object-contain p-8" />
            ) : (
              <Silhouette category={category} className="mx-auto max-w-md" />
            )}
          </Reveal>
          <Reveal delay={0.1}>
            {product ? (
              <>
                <p className="text-xs uppercase tracking-[0.3em]">{product.brand}</p>
                <h1 className="mt-4 text-5xl font-light">{product.name}</h1>
                <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{product.description}</p>
                {product.sizes.length ? <AddToBag product={product} /> : <p className="mt-8 text-2xl">{NO_PRICE}</p>}
              </>
            ) : (
              <>
                <h1 className="text-xs uppercase tracking-[0.3em]">{category}: coming soon</h1>
                <Skeleton className="mt-6 h-12 w-3/4" />
                <Skeleton className="mt-6 h-4 w-full" />
                <Skeleton className="mt-3 h-4 w-5/6" />
              </>
            )}
            <dl className="mt-12 border-t">
              {(details || fields.map((f) => [f, undefined])).map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 border-b py-4 text-sm">
                  <dt className="uppercase tracking-widest">{label}</dt>
                  <dd className="text-right">{value ?? <Skeleton className="h-3 w-24" />}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
