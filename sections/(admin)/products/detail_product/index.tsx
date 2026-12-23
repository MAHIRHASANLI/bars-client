import { getDataProductByIdAdmin } from "@/api/products_request";
import FormContainerProductComponent from "@/components/(admin)/products/form_container_product";
import { notFound } from "next/navigation";

const UpdateProductSection = async ({ id }: { id: string }) => {
  const product = await getDataProductByIdAdmin(Number(id));
  console.log("product-; ",product)
  console.log("Product Images: ", product.images)
  if (!product) notFound();

  return <FormContainerProductComponent product={product} mode="update" />;
};

export default UpdateProductSection;
