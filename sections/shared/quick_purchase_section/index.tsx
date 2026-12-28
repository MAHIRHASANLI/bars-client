import FeaturedCardComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_card_component";
import FeaturedCarouselComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_component";
import SectionHeading from "@/components/shared/section_heading_component_h2";
import { getDataBySlugSectionWithProducts } from "@/api/sections_request";
import { ProductSectionWithProductsType } from "@/types/section";

const QuickPurchaseSection = async () => {
  const { products: productDatas, title: sectionTitle } =
    await getDataBySlugSectionWithProducts<ProductSectionWithProductsType>(
      "suretli-alis",
    );
  return (
    <section className="py-12">
      <SectionHeading title={sectionTitle} className="center" />

      <FeaturedCarouselComponent>
        {productDatas.map((item) => (
          <FeaturedCardComponent key={item.id} item={item} />
        ))}
      </FeaturedCarouselComponent>
    </section>
  );
};

export default QuickPurchaseSection;
