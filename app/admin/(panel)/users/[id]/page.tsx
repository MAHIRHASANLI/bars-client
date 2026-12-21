// app/admin/(panel)/products/[id]/page.tsx
import { notFound } from "next/navigation";
// import ProductDetail from "@/components/(admin)/products/detail/product_detail";
import { productDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = productDatas.find((p) => String(p.id) === id);
  if (!product) notFound();

  return <div>ID: {id}</div>
//   <ProductDetail product={product} />;
}