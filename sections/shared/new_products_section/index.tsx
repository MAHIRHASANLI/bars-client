import SectionHeading from "@/components/shared/section_heading_component_h2";
import GeneralCarouselComponent from "@/components/shared/carousels/content_carousel/content_carousel_component";
import ContentCarouselCardComponent from "@/components/shared/carousels/content_carousel/content_carousel_card_component";
import { getDataBySlugSectionWithProducts } from "@/api/sections_request";
import { ProductSectionWithProductsType } from "@/types/section";

//! Yeni məhsullar bölməsini göstərir.
const NewProductsSection = async () => {
  //TODO const products = await getNewProducts(); // fetch → C# API
  const { products: productDatas, title: sectionName } =
    await getDataBySlugSectionWithProducts<ProductSectionWithProductsType>(
      "yeni-mehsullar",
    );

  return (
    <section className="py-8 pb-3 max-[1000px]:py-5">
      {/* Bölmənin başlığını göstərir. */}
      <SectionHeading title={sectionName} />

      {/* Yeni məhsulları karusel formasında göstərir. QEYD: KARUSEL BIR COX YERDE GOSTERILIR*/}
      <GeneralCarouselComponent preset="wide" className="min-[1000px]:pt-2">
        {/* Məhsullar massivini dövr edərək hər biri üçün kart yaradır. */}
        {productDatas.map((item) => (
          <ContentCarouselCardComponent key={item.id} item={item} />
        ))}
      </GeneralCarouselComponent>
    </section>
  );
};

export default NewProductsSection;
