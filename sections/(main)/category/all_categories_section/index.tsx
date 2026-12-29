import { getDataAllCategories } from "@/api/categories_request";
import ScrollCarouselComponent from "@/components/shared/carousels/scroll_carousel/scroll_carousel_cantainer";
import ScrollCarouselItemComponent from "@/components/shared/carousels/scroll_carousel/scroll_carousel_card";
import { CategorySectionDtoType } from "@/types/category";

const AllCategoriesCarouselSection =async () => {
  const categoryDatas = await getDataAllCategories<CategorySectionDtoType>();
  return (
    <section>
      <ScrollCarouselComponent preset="extraWide" className="pb-8 pt-4 max-[1000px]:pt-3 max-[1000px]:pb-7">
        {categoryDatas.map((item) => (
          <ScrollCarouselItemComponent key={item.id} item={item} />
        ))}
      </ScrollCarouselComponent>
    </section>
  );
};

export default AllCategoriesCarouselSection;
