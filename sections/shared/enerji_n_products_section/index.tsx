import FeaturedCarouselComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_component";
import ProductCardComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_card_component";
import SubheadingComponent from "@/components/shared/section_heading_component_h2";
import { enerjiNProductsDatas, productDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";

const EnerjiNProductsSection = () => {

  return (
    <section className="py-8">
      <SubheadingComponent title="Peşəkar qaz həlləri — ENERJİ-N"/>

      <FeaturedCarouselComponent>
        {productDatas?.map((item) => (
          <ProductCardComponent key={item.id} item={item} />
        ))}
      </FeaturedCarouselComponent>
    </section>
  );
};

export default EnerjiNProductsSection;
