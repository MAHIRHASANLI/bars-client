"use client";

import { useState } from "react";
import FeaturedCardComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_card_component";
import ProductSortComponent from "./sort_products";
import { PriceRange } from "@/sections/(main)/category/category_campaign";
import { CategoryWithProductType } from "@/types/category";
import { getPrice } from "@/utils/get_price";

type Props = {
  products: CategoryWithProductType["products"];
  query?: string;
  priceRange?: PriceRange;
};

const CategoryProductsComponent = ({ products, query, priceRange }: Props) => {
  const [sortType, setSortType] = useState("popular");
  const search = query?.trim().toLowerCase();

  // Axtarış və qiymət filtri
  const filteredProducts = products.filter((product) => {
    const { currentPrice } = getPrice(product);

    if (
      search &&
      !product.title.toLowerCase().includes(search) &&
      !product.subtitle?.toLowerCase().includes(search)
    ) {
      return false;
    }

    if (priceRange?.min != null && currentPrice < priceRange.min) return false;
    if (priceRange?.max != null && currentPrice > priceRange.max) return false;

    return true;
  });

  // "popular" seçiləndə backend-dən gələn sıra qalır
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortType === "price-asc") return getPrice(a).currentPrice - getPrice(b).currentPrice;
    if (sortType === "price-desc") return getPrice(b).currentPrice - getPrice(a).currentPrice;
    return 0;
  });

  return (
    <div className="pt-4 max-[1000px]:pt-0">
      <div className="flex items-center justify-between max-[1000px]:flex-col max-[1000px]:items-stretch max-[1000px]:gap-3">
        <span className="px-2 pr-4 text-sm text-black max-[1000px]:order-2 max-[1000px]:px-0">
          {sortedProducts.length} Məhsul
        </span>
        <ProductSortComponent sortType={sortType} setSortType={setSortType} />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-x-6 gap-y-10 max-[1100px]:grid-cols-2 max-[1000px]:mt-4 max-[1000px]:gap-x-3 max-[1000px]:gap-y-8">
        {sortedProducts.length > 0 ? (
          sortedProducts.map((item) => <FeaturedCardComponent key={item.id} item={item} />)
        ) : (
          <p className="col-span-full py-10 text-center text-(--secondary-color)">
            Məhsul tapılmadı.
          </p>
        )}
      </div>
    </div>
  );
};

export default CategoryProductsComponent;