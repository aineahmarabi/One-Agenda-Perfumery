"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "framer-motion";
import { Menu, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { shopLinks } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { CartDrawer } from "./CartDrawer";
import { SearchBar } from "./SearchBar";
import { Sidebar } from "./Sidebar";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { count, openCart, closeCart } = useCart();
  const pathname = usePathname();
  useEffect(() => {
    setOpen(false);
    closeCart();
  }, [pathname, closeCart]);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
        <LayoutGroup>
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <button className="flex items-center gap-2 text-sm uppercase tracking-widest" onClick={() => setOpen(true)} aria-label="Menu" aria-expanded={open}>
              <Menu className="h-5 w-5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
            {/* On phones the name steps aside so the search box has room. */}
            <motion.div layout="position" className={cn("transition-opacity duration-300", searching && "max-sm:hidden")}>
              <Link href="/" className="whitespace-nowrap text-sm font-medium uppercase tracking-[0.3em] sm:text-base">One Agenda</Link>
            </motion.div>
            <div className="flex items-center gap-4 lg:gap-6">
              {shopLinks.slice(0, 2).map(([label, href]) => (
                <motion.div key={label} layout="position" className="hidden lg:block">
                  <Link href={href} className="text-sm uppercase tracking-widest hover:underline">{label}</Link>
                </motion.div>
              ))}
              <SearchBar open={searching} onOpenChange={setSearching} />
              <motion.button layout="position" onClick={openCart} aria-label={`Cart, ${count} items`} className="relative">
                <ShoppingBag className="h-5 w-5" />
                {count > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-xs text-background">{count}</span>}
              </motion.button>
            </div>
          </div>
        </LayoutGroup>
      </nav>
      <Sidebar open={open} onClose={close} />
      <CartDrawer />
    </>
  );
}
