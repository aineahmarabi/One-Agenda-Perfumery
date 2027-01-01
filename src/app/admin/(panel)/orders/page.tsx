import { primary } from "@/components/forms/styles";
import { Reveal } from "@/components/ui/Reveal";
import { updateOrder } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/server/auth";
import { listOrders, ORDER_STATUSES } from "@/lib/server/db";
import { priceText, totalText } from "@/lib/utils";

export default async function Orders() {
  await requireAdmin();
  const orders = listOrders();
  return (
    <>
      <h1 className="text-4xl font-light">Orders</h1>
      {orders.length === 0 && <p className="mt-8 text-muted-foreground">No orders yet.</p>}
      <ul className="mt-8 space-y-4">
        {orders.map((o) => (
          <li key={o.id}>
            <Reveal className="rounded-2xl border p-6">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h2 className="text-xl">#{o.id} · {o.name}</h2>
                  <p className="text-sm text-muted-foreground">{o.createdAt} UTC · {o.payment}</p>
                  <p className="mt-2 text-sm"><a className="underline" href={`tel:${o.phone}`}>{o.phone}</a> · <a className="underline" href={`mailto:${o.email}`}>{o.email}</a></p>
                  <p className="text-sm">{o.location}</p>
                  {o.instructions && <p className="text-sm text-muted-foreground">{o.instructions}</p>}
                  {o.termsAccepted && <p className="text-xs text-muted-foreground">Terms accepted: {o.termsAccepted}</p>}
                </div>
                <form action={updateOrder} className="flex items-start gap-2">
                  <input type="hidden" name="id" value={o.id} />
                  <select key={o.status} name="status" defaultValue={o.status} aria-label="Order status" className="rounded-xl border px-4 py-2 text-sm">
                    {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <button className={`${primary} !px-4 !py-2 text-sm`}>Update</button>
                </form>
              </div>
              <ul className="mt-4 space-y-1 border-t pt-4 text-sm">
                {o.lines.map((l) => (
                  <li key={`${l.name}-${l.size}`} className="flex justify-between gap-4"><span>{l.quantity} × {l.name}{l.size && ` (${l.size})`}</span><span>{priceText(l.price * l.quantity)}</span></li>
                ))}
                <li className="flex justify-between gap-4 pt-2 text-base"><span>Total</span><span>{totalText(o.lines.map((l) => l.price * l.quantity))}</span></li>
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
