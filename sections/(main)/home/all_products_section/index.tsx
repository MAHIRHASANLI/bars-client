import SubheadingComponent from "@/components/shared/section_heading_component_h2";
import AllProductCarouselComponent from "@/components/shared/carousels/scroll_carousel/scroll_carousel_cantainer";
import AllProductItemComponent from "@/components/shared/carousels/scroll_carousel/scroll_carousel_card";
import { getDataAllCategoryToSection } from "@/api/categories_request";
import { CategorySectionDtoType } from "@/types/category";

const AllProductsCatecorySection =async  () => {
 const categoryDatas = await getDataAllCategoryToSection<CategorySectionDtoType>();
  return (
    <section className="pb-3">
      <SubheadingComponent title="Bütün məhsulları kəşf et" />
      <AllProductCarouselComponent preset="extraWide" className="min-[1000px]:pt-6 pt-4">
        {categoryDatas.map((item) => (
          <AllProductItemComponent key={item.id} item={item} />
        ))}
      </AllProductCarouselComponent>
    </section>
  );
};

export default AllProductsCatecorySection;
