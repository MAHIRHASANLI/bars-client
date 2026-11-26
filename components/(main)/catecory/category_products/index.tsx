"use client";

import FeaturedCardComponent from "@/components/shared/carousels/featured_carousel/feature_carousel_card_component";
import { productDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
import ProductSortComponent from "./sort_products";
import { useState } from "react";
import ProductCardSkeletonComponent from "@/components/shared/skeletons/skeleton_feature_carousel_card";
import { notFound } from "next/navigation";

type Props = {
  pathname: string;
  query?: string;
  priceRange?: {
    min: number | null;
    max: number | null;
  };
};

const CategoryProductsComponent = ({ pathname, query, priceRange }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  // Seçilmiş sıralama növünü idarə edir.
  const [sortType, setSortType] = useState("popular");
  
  // Məhsulları axtarışa, kateqoriyaya və qiymətə görə süzürük.
  const filteredProducts = productDatas.filter((product) => {
    // Kateqoriya rejimi
    if (pathname) {
      
      const matchesCategory =
        product.category === pathname || product.category.includes(pathname);
  
      if (!matchesCategory) return false;
    } 
    // Axtarış rejimi
    if (query) {
      const search = query.toLowerCase();

      const matchesSearch =
       product.title.toLowerCase().includes(search) ||
       product.subtitle.toLowerCase().includes(search) ||
       product.description?.toLowerCase().includes(search);

      if (!matchesSearch) return false;
    }

    // else if (!query) {
    //   return false;
    // }

    // Minimum qiymət yoxlanışı
    if (priceRange?.min != null && product.price < priceRange.min) {
      return false;
    }

    // Maksimum qiymət yoxlanışı
    if (priceRange?.max != null && product.price > priceRange.max) {
      return false;
    }

    return true;
  });
if(!filteredProducts) notFound();
  // Süzülmüş məhsulları seçilmiş növə görə sıralayırıq.
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortType) {
      case "price-asc":
        return a.price - b.price;

      case "price-desc":
        return b.price - a.price;

      default:
        return 0;
    }
  });

  return (
    <div className="pt-4 max-[1000px]:pt-0">
      {/* Yuxarı panel: məhsul sayı + sıralama */}
      <div className="flex items-center justify-between max-[1000px]:flex-col max-[1000px]:items-stretch max-[1000px]:gap-3">
        <span className="text-sm text-black px-2 pr-4 max-[1000px]:order-2 max-[1000px]:px-0">
          {sortedProducts.length} Məhsul
        </span>

        {/* Məhsulların sıralanma seçimini göstərir. */}
        <ProductSortComponent sortType={sortType} setSortType={setSortType} />
      </div>

      {/* Kartlar */}
      <div className="mt-6 grid grid-cols-3 gap-x-6 gap-y-10 max-[1100px]:grid-cols-2 max-[1000px]:mt-4 max-[1000px]:gap-x-3 max-[1000px]:gap-y-8">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <ProductCardSkeletonComponent key={index} />
          ))
        ) : sortedProducts.length > 0 ? (
          sortedProducts.map((item) => (
            <FeaturedCardComponent
              key={item.id}
              item={item}
            />
          ))
        ) : (
          <p className="col-span-full py-10 text-center text-gray-500">
            Məhsul tapılmadı.
          </p>
        )}
      </div>
    </div>
  );
};

export default CategoryProductsComponent;
