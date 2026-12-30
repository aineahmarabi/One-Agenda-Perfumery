import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { isAdmin } from "@/lib/server/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4">
      <div className="flex w-full justify-center rounded-2xl"><LoginForm /></div>
    </main>
  );
}
