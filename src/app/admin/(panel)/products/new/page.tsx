import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/server/auth";

export default async function NewProduct() {
  await requireAdmin();
  return (
    <>
      <h1 className="text-4xl font-light">Add product</h1>
      <ProductForm />
    </>
  );
}
