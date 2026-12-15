"use client";

import TableProductsComponent from "@/components/(admin)/products/table";
import TableContainerComponent from "@/components/(admin)/common/table_container";

const ProductAdminSection = () => {
  return (
    <section>
      <TableContainerComponent
        title="Məhsullar"
        desc="Mövcud məhsulları idarə edin və yeni məhsullar əlavə edin"
      >
        <TableProductsComponent />
      </TableContainerComponent>
    </section>
  );
};

export default ProductAdminSection;
