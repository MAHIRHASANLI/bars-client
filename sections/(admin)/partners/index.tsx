import TableContainerComponent from "@/components/(admin)/common/table_container";
import TablePartnersComponent from "@/components/(admin)/partners/table";

const PartnersAdminSection = () => {
  return (
    <section>
      <TableContainerComponent
        title="Tərəfdaşlar"
        desc="Mövcud tərəfdaşları idarə edin və yeni tərəfdaşlar əlavə edin"
        addLabel="Yeni tərəfdaş yarat"
      >
        <TablePartnersComponent />
      </TableContainerComponent>
    </section>
  );
};

export default PartnersAdminSection;
