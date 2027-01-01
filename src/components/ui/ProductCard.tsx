"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bestseller } from "./Bestseller";
import { BuyButtons } from "./BuyButtons";
import { Silhouette, Skeleton } from "./Skeleton";
import { NO_PRICE, toSlug, type Category, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product, category }: { product?: Product; category: Category }) {
  const href = `/product/${product ? product.slug : `preview-${toSlug(category)}`}`;
  return (
    <motion.div data-product initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -4 }} transition={{ duration: 0.3 }}>
      <Link href={href} className="relative block" aria-label={product ? undefined : `${category}: product coming soon`}>
        {product ? (
          <>
            {product.image ? (
              <Image src={product.image} alt={`${product.brand} ${product.name}`} width={600} height={750} quality={90} sizes="(min-width: 1024px) 25vw, 50vw" unoptimized={!product.image.startsWith("https://")} className="aspect-[4/5] w-full rounded-xl bg-muted object-contain p-4" />
            ) : (
              <Silhouette category={category} />
            )}
            <Bestseller product={product} className="absolute left-2 top-2 px-2 sm:left-3 sm:top-3 sm:px-3" />
            <h3 className="mt-4 text-lg leading-snug">{product.name}</h3>
            <p className="text-sm text-muted-foreground">by {product.brand}</p>
            <p className="mt-1">{product.sizes.length ? `From ${formatPrice(Math.min(...product.sizes.map((s) => s.price)))}` : NO_PRICE}</p>
          </>
        ) : (
          <>
            <Silhouette category={category} />
            <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">{category}</p>
            <Skeleton className="mt-2 h-4 w-3/4" />
            <Skeleton className="mt-2 h-4 w-1/3" />
          </>
        )}
      </Link>
      {product && <BuyButtons product={product} compact />}
    </motion.div>
  );
}
