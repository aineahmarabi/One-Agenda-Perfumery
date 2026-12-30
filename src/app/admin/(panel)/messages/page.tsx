import { Reveal } from "@/components/ui/Reveal";
import { updateMessage } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/server/auth";
import { listMessages } from "@/lib/server/db";
import { cn } from "@/lib/utils";

export default async function Messages() {
  await requireAdmin();
  const messages = listMessages();
  return (
    <>
      <h1 className="text-4xl font-light">Messages</h1>
      {messages.length === 0 && <p className="mt-8 text-muted-foreground">No messages yet.</p>}
      <ul className="mt-8 space-y-4">
        {messages.map((m) => (
          <li key={m.id}>
            <Reveal className={cn("rounded-2xl border p-6", !m.handled && "border-foreground")}>
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h2 className="text-xl">{m.name} · {m.topic}</h2>
                  <p className="text-sm text-muted-foreground">{m.createdAt} UTC</p>
                  <p className="mt-1 text-sm"><a className="underline" href={`mailto:${m.email}`}>{m.email}</a>{m.phone && <> · <a className="underline" href={`tel:${m.phone}`}>{m.phone}</a></>}</p>
                </div>
                <form action={updateMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="handled" value={String(!m.handled)} />
                  <button className="text-sm underline">{m.handled ? "Mark as unread" : "Mark as handled"}</button>
                </form>
              </div>
              <p className="mt-4 whitespace-pre-wrap border-t pt-4 leading-relaxed">{m.message}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
