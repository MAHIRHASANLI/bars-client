"use client";

import { useState } from "react";
import CategoryProductsComponent from "@/components/(main)/catecory/category_products";
import CategorySidebarComponent from "@/components/(main)/catecory/category_sidebar";
import { CategoryWithProductType } from "@/types/category";

export type PriceRange = {
  min: number | null;
  max: number | null;
};

// Yalnız category qəbul edir, setPriceRange yoxdur
const CategoryCampaignComponent = ({
  category,
}: {
  category: CategoryWithProductType;
}) => {
  const [priceRange, setPriceRange] = useState<PriceRange>({
    min: null,
    max: null,
  });

  return (
    <div className="mt-2 grid grid-cols-[290px_minmax(0,1fr)] gap-8 border-t border-(--line-color) py-8 max-[1000px]:grid-cols-1 max-[1000px]:gap-4 max-[1000px]:py-4">
      <CategorySidebarComponent
        category={category}
        setPriceRange={setPriceRange}
      />
      <CategoryProductsComponent
        products={category.products}
        priceRange={priceRange}
      />
    </div>
  );
};

export default CategoryCampaignComponent;
