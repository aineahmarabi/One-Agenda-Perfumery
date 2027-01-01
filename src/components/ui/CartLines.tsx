"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Silhouette } from "./Skeleton";
import { useCart } from "@/lib/cart";
import { priceText } from "@/lib/utils";

export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { lines, setQuantity } = useCart();
  return (
    <ul className="divide-y">
      {lines.map(({ key, quantity, product, size }) => (
        <li key={key} className="flex gap-4 py-6">
          {product.image ? (
            <Image src={product.image} alt="" width={96} height={120} unoptimized={!product.image.startsWith("https://")} className="h-28 w-24 shrink-0 rounded-xl object-contain" />
          ) : (
            <Silhouette category={product.category} className="h-28 w-24 shrink-0 overflow-hidden" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">by {product.brand}{size.label && ` · ${size.label}`}</p>
            <Link href={`/product/${product.slug}`} onClick={onNavigate} className="text-lg">{product.name}</Link>
            <p className="mt-1 text-sm">{priceText(size.price * quantity)}</p>
            <div className="mt-3 flex items-center gap-4">
              <button onClick={() => setQuantity(key, quantity - 1)} aria-label={`Decrease ${product.name}`}><Minus className="h-4 w-4" /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(key, quantity + 1)} aria-label={`Increase ${product.name}`}><Plus className="h-4 w-4" /></button>
              <button onClick={() => setQuantity(key, 0)} aria-label={`Remove ${product.name}`} className="ml-auto"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
