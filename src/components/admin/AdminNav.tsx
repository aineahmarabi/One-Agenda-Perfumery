"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Inbox, LayoutDashboard, LogOut, Package, ShoppingBag } from "lucide-react";
import { logout } from "@/lib/admin-actions";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
];
const item = "flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2 text-sm transition-colors";

export function AdminNav() {
  const pathname = usePathname();
  return (
    <aside className="flex gap-2 overflow-x-auto border-b bg-background p-4 md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
      <p className="hidden px-4 pb-6 pt-2 text-sm uppercase tracking-[0.3em] md:block">One Agenda</p>
      {links.map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn(item, active ? "bg-primary text-primary-foreground" : "hover:bg-muted")}>
            <Icon className="h-4 w-4" />{label}
          </Link>
        );
      })}
      <Link href="/" target="_blank" className={cn(item, "hover:bg-muted md:mt-auto")}><ExternalLink className="h-4 w-4" />View shop</Link>
      <form action={logout}><button className={cn(item, "w-full hover:bg-muted")}><LogOut className="h-4 w-4" />Sign out</button></form>
    </aside>
  );
}
