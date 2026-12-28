import FeaturedCarouselComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_component";
import ProductCardComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_card_component";
import SubheadingComponent from "@/components/shared/section_heading_component_h2";
import { getDataBySlugSectionWithProducts } from "@/api/sections_request";
import { ProductSectionWithProductsType } from "@/types/section";

const EnerjiNProductsSection = async () => {
  const { products: productDatas, title: sectionName } =
    await getDataBySlugSectionWithProducts<ProductSectionWithProductsType>(
      "pesekar-qaz-helleri-enerji-n",
    );
  return (
    <section className="py-8">
      <SubheadingComponent title={sectionName} />

      <FeaturedCarouselComponent>
        {productDatas?.map((item) => (
          <ProductCardComponent key={item.id} item={item} />
        ))}
      </FeaturedCarouselComponent>
    </section>
  );
};

export default EnerjiNProductsSection;
