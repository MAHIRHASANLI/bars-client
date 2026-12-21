"use client";

import TableBrandsComponent from "@/components/(admin)/brands/table";
import TableContainerComponent from "@/components/(admin)/common/table_container";

const BrandsAdminSection = () => {
  return (
    <section>
      <TableContainerComponent
        title="Brendlər"
        desc="Məhsul brendlərini idarə edin"
      >
        <TableBrandsComponent />
      </TableContainerComponent>
    </section>
  );
};

export default BrandsAdminSection;
