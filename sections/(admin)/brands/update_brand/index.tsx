import { brandDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
import FormContainerBrandComponent from "@/components/(admin)/brands/form_container_brand";
import { notFound } from "next/navigation";

const UpdateBrandSection = ({ id }: { id: string }) => {
  const brand = brandDatas.find((b) => String(b.id) === id);
  if (!brand) notFound();
  return <FormContainerBrandComponent brand={brand} mode="update" />;
};

export default UpdateBrandSection;
