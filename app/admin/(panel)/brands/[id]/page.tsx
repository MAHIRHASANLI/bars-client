// app/admin/(panel)/Brandss/[id]/page.tsx
import UpdateBrandAdminContainer from "@/containers/(admin)/brands/update_brand";

export default async function BrandsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <UpdateBrandAdminContainer id={id}/>
}