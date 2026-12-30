import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopBrowser } from "@/components/sections/ShopBrowser";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center">Loading the shop…</p>}>
      <ShopBrowser />
    </Suspense>
  );
}
