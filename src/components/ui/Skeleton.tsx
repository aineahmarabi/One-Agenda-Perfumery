import type { Category } from "@/lib/products";
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-muted", className)} aria-hidden="true">
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/70 to-transparent motion-safe:animate-shimmer" />
    </div>
  );
}

/** Each product type has its own silhouette, so shoppers can tell them apart before photos arrive. */
const shapes: Record<Category, string[]> = {
  Perfumes: ["h-6 w-10", "h-3 w-5", "h-28 w-24 rounded-3xl"],
  Colognes: ["h-8 w-8", "h-3 w-5", "h-36 w-16"],
  Facials: ["h-8 w-24", "h-20 w-28"],
  "Body Wash": ["h-5 w-8", "h-3 w-4", "h-36 w-20 rounded-t-3xl"],
};

export function Silhouette({ category, className }: { category: Category; className?: string }) {
  return (
    <div className={cn("flex aspect-[4/5] flex-col items-center justify-center gap-1 rounded-xl border", className)}>
      {shapes[category].map((shape) => <Skeleton key={shape} className={shape} />)}
    </div>
  );
}
