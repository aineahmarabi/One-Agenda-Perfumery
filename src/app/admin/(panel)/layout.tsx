import { AdminNav } from "@/components/admin/AdminNav";
import { PageNav } from "@/components/layout/PageNav";
import { requireAdmin } from "@/lib/server/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="md:flex">
      <AdminNav />
      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <div className="-mx-4 mb-6 sm:-mx-6 lg:-mx-8">
          <PageNav home="/admin" label="Overview" />
        </div>
        {children}
      </main>
    </div>
  );
}
