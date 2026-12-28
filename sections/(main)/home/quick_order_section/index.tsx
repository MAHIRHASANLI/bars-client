import FeaturedCarouselComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_component";
import SubheadingComponent from "@/components/shared/section_heading_component_h2";
import FeaturedCardComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_card_component";
import { ProductSectionWithProductsType } from "@/types/section";
import { getDataBySlugSectionWithProducts } from "@/api/sections_request";

//!12 Sürətli sifariş bölməsi "Sifarişinizi tez bir zamanda rəsmiləşdirin*/

const QuickOrderSection = async () => {
  const { products: productDatas } =
    await getDataBySlugSectionWithProducts<ProductSectionWithProductsType>(
      "suretli-alis",
    );
  return (
    <section className="py-8">
      <SubheadingComponent title="Sifarişinizi tez bir zamanda rəsmiləşdirin" />
      <FeaturedCarouselComponent>
        {productDatas?.map((item) => (
          <FeaturedCardComponent key={item.id} item={item} />
        ))}
      </FeaturedCarouselComponent>
    </section>
  );
};

export default QuickOrderSection;
