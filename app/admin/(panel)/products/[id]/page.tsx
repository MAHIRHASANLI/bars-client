// app/admin/(panel)/products/[id]/page.tsx
import UpdateProductAdminContainer from "@/containers/(admin)/products/update_product";

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // const product = productDatas.find((p) => String(p.id) === id);
  // if (!product) notFound();

  return <UpdateProductAdminContainer id={id}/>
}