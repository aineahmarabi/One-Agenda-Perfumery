import { CartProvider } from "@/lib/cart";
import { listProducts } from "@/lib/server/db";
import { Navbar } from "@/components/layout/Navbar";
import { PageNav } from "@/components/layout/PageNav";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Footer } from "@/components/layout/Footer";

export const dynamic = "force-dynamic";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider products={listProducts()}>
      <Navbar />
      <main>
        <PageNav />
        {children}
        <ScrollToTop />
      </main>
      <Footer />
    </CartProvider>
  );
}
