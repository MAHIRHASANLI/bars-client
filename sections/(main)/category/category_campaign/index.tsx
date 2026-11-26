"use client";
import CategoryProductsComponent from "@/components/(main)/catecory/category_products";
import CategorySidebarComponent from "@/components/(main)/catecory/category_sidebar";
import { CategoryType } from "@/types/links";
import { useState } from "react";
export type PriceRange = {
  min: number | null;
  max: number | null;
};
const CategoryCampaignComponent = ({
  category,
}: {
  category: CategoryType;
}) => {
  // Qiymət aralığını idarə edir.
  const [priceRange, setPriceRange] = useState<PriceRange>({min: null,max: null,});

 

  return (
    <div className="grid grid-cols-[290px_minmax(0,1fr)] gap-8 mt-2 py-8 border-t border-(--line-color) max-[1000px]:grid-cols-1 max-[1000px]:gap-4 max-[1000px]:py-4">
      {/* Sol tərəf: Filterlər */}
      <CategorySidebarComponent setPriceRange={setPriceRange}   pathname={category.slug}/>
      {/* Sağ tərəf: Məhsullar */}
      <CategoryProductsComponent
        pathname={category.slug}
        priceRange={priceRange}
      />
    </div>
  );
};

export default CategoryCampaignComponent;
