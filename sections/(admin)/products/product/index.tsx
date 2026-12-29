
// Məhsul cədvəlini göstərən Client Component
import TableProductsComponent from "@/components/(admin)/products/table";
// Cədvəli əhatə edən ümumi konteyner
import TableContainerComponent from "@/components/(admin)/common/table_container";
// Backend-dən məhsulları gətirən API funksiyası
import { getDataProductsAdmin } from "@/api/products_request";
import { ProductAdminListItemDtoType } from "@/types/product";


// Server Component
const ProductAdminSection = async () => {
  // Backend-dən bütün məhsulları əldə edirik
  // await cavab gələnə qədər gözləyir
  const productDatas = await getDataProductsAdmin<ProductAdminListItemDtoType>();
  return (
    <section>
      {/* Cədvəlin başlıq və təsvir hissəsi */}
      <TableContainerComponent
        title="Məhsullar"
        desc="Mövcud məhsulları idarə edin və yeni məhsullar əlavə edin"
        addLabel="Yeni məhsul yarat"
      >
        {/* Məhsul məlumatlarını props vasitəsilə ötürürük */}
        <TableProductsComponent productDatas={productDatas} />
      </TableContainerComponent>
    </section>
  );
};

export default ProductAdminSection;
