import { Star } from "lucide-react";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

/** The client's wording for products on their best-selling list. */
export function Bestseller({ product, className }: { product: Product; className?: string }) {
  if (!product.collections.includes("Bestsellers")) return null;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full bg-foreground px-3 py-1 text-xs uppercase tracking-widest text-background", className)}>
      <Star className="h-3 w-3 fill-current" />Bestseller
    </span>
  );
}
