import TableBranchesComponent from "@/components/(admin)/branches/table";
import TableContainerComponent from "@/components/(admin)/common/table_container";
import React from "react";

const BranchesAdminSection = () => {
  return (
    <section>
      <TableContainerComponent
        title="Filiallar"
        desc="Şirkətimizin filiallarını və onların məlumatlarını idarə edin"
      >
        <TableBranchesComponent />
      </TableContainerComponent>
    </section>
  );
};

export default BranchesAdminSection;
