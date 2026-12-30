import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { requireAdmin } from "@/lib/server/auth";
import { listMessages, listOrders, listProducts } from "@/lib/server/db";
import { formatPrice } from "@/lib/utils";

export default async function Overview() {
  await requireAdmin();
  const orders = listOrders();
  const stats = [
    { label: "Products", value: listProducts().length, href: "/admin/products" },
    { label: "New orders", value: orders.filter((o) => o.status === "New").length, href: "/admin/orders" },
    { label: "Unread messages", value: listMessages().filter((m) => !m.handled).length, href: "/admin/messages" },
    { label: "Value of delivered orders", value: formatPrice(orders.filter((o) => o.status === "Delivered").reduce((n, o) => n + o.total, 0)), href: "/admin/orders" },
  ];
  return (
    <>
      <h1 className="text-4xl font-light">Overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <Link href={s.href} className="block h-full rounded-2xl border p-6 transition-shadow hover:shadow-lg">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-4xl font-light">{s.value}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
