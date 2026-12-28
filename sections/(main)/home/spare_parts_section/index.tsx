import GeneralCarouselComponent from "@/components/shared/carousels/content_carousel/content_carousel_component";
import SubheadingComponent from "@/components/shared/section_heading_component_h2";
import ContentCarouselCardComponent from "@/components/shared/carousels/content_carousel/content_carousel_card_component";
import { getDataBySlugSectionWithProducts } from "@/api/sections_request";
import { ProductSectionWithProductsType } from "@/types/section";


const SparePartsSection = async () => {
  const { products: productDatas, title: sectionName} =
    await getDataBySlugSectionWithProducts<ProductSectionWithProductsType>("suretli-alis");
  return (
    <section className="py-8 pb-3 max-[1000px]:py-5">
      <SubheadingComponent
        title={sectionName}
        description="Qaz sayğacları, tənzimləyicilər və digər qaz avadanlıqları üçün ehtiyat hissələrini kəşf edin"
      />

      <GeneralCarouselComponent preset="wide" className="pt-6 max-[1000px]:pt-4">
        {productDatas.map((item)=><ContentCarouselCardComponent key={item.id} item={item}/>)}
      </GeneralCarouselComponent>
    </section>
  );
};

export default SparePartsSection;
