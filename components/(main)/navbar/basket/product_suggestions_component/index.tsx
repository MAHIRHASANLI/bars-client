"use client";

import React, { useEffect, useState } from "react";
import { getDataBySlugSectionWithProducts } from "@/api/sections_request";
import { CartSuggestionType, useBasketStore } from "@/stores/basket_store";
import { ProductSectionWithProductsType } from "@/types/section";
import { formatPrice } from "@/utils/format_price_component";
import ProductThumbnailComponent from "../product_thumbnail_component";

const ProductSuggestionsComponent = () => {
  const [products, setProducts] = useState<ProductSectionWithProductsType>();

  const addBasketItem = useBasketStore((state) => state.addBasketItem);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response =
          await getDataBySlugSectionWithProducts<ProductSectionWithProductsType>(
            "siz-de-beyene-bilersiniz",
          );

        setProducts(response);
      } catch (error) {
        console.error("Təklif olunan məhsullar yüklənmədi:", error);
      }
    };

    fetchProducts();
  }, []);
  const handleAddBasket = (
  product: ProductSectionWithProductsType["products"][number],
) => {
const basketProduct: CartSuggestionType = {
  id: product.id,
  title: product.title,
  subtitle: product.subtitle,
  slug: product.slug,
  price: product.price,
  discountPrice: product.discountPrice,
  badge: product.badge,
  imageUrl: product.mainImage?.imageUrl ?? null,
};

  addBasketItem(basketProduct);
};
  return (
    <section className="pb-6 pt-12 max-[500px]:pt-8">
      <h3 className="mb-6 text-2xl font-semibold text-[#1d1d1f] max-[500px]:text-xl">
        {products?.title}
      </h3>

      <ul className="border-t border-(--line-color)">
        {products?.products.map((product) => (
          <li
            key={product.id}
            className="flex items-center gap-4 border-b border-(--line-color) py-4"
          >
            {product.mainImage && (
              <ProductThumbnailComponent
                src={product.mainImage.imageUrl}
                alt={product.mainImage.altText ?? product.title}
              />
            )}

            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-base font-medium text-[#1d1d1f] max-[500px]:text-sm">
                {product.title}
              </p>

              <p className="mt-1 text-sm text-[#1d1d1f]">
                {formatPrice(product.discountPrice ?? product.price)} ₼
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleAddBasket(product)}
              className="cursor-pointer text-base font-semibold text-(--logo-color) duration-300 hover:text-(--logo-color-hover) max-[500px]:text-sm"
            >
              Səbətə
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProductSuggestionsComponent;
