import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/server/auth";
import { getProduct } from "@/lib/server/db";

export default async function EditProduct({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return (
    <>
      <h1 className="text-4xl font-light">Edit product</h1>
      <ProductForm key={product.slug} product={product} />
    </>
  );
}
