"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Silhouette, Skeleton } from "./Skeleton";
import { NO_PRICE, toSlug, type Category, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product, category }: { product?: Product; category: Category }) {
  const href = `/product/${product ? product.slug : `preview-${toSlug(category)}`}`;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -4 }} transition={{ duration: 0.3 }}>
      <Link href={href} className="block" aria-label={product ? undefined : `${category}: product coming soon`}>
        {product ? (
          <>
            {product.image ? (
              <Image src={product.image} alt={`${product.brand} ${product.name}`} width={600} height={750} unoptimized className="aspect-[4/5] w-full rounded-xl bg-muted object-contain p-4" />
            ) : (
              <Silhouette category={category} />
            )}
            <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">{product.brand}</p>
            <h3 className="mt-1 text-lg">{product.name}</h3>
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
    </motion.div>
  );
}
