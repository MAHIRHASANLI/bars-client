import PrimaryButton from "@/components/shared/buttons/primary_button";
import SectionHeading from "@/components/shared/section_heading_component_h2";

const EmptyFavoritesComponent = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <SectionHeading
        title="Siz hələ seçilmişlərə məhsul əlavə etməmisiniz"
        description="Bəyəndiyiniz məhsulları seçilmişlərə əlavə edin və sonra onlara
        buradan rahatlıqla baxın"
        className="mb-6"
        align="center"
      />

      <PrimaryButton href="/" >Alış-verişə keçin</PrimaryButton>
    </div>
  );
};

export default EmptyFavoritesComponent;
